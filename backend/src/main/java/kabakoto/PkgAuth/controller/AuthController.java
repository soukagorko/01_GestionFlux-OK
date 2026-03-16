package kabakoto.PkgAuth.controller;

import kabakoto.PKFlux.repositories.FluxRepository;
import kabakoto.PkgAuth.dto.*;
import kabakoto.PkgAuth.entity.AuditLog;
import kabakoto.PkgAuth.entity.Service;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.payload.AuthResponse;
import kabakoto.PkgAuth.payload.LoginRequest;
import kabakoto.PkgAuth.payload.RegisterRequest;
import kabakoto.PkgAuth.repository.AuditLogRepository;
import kabakoto.PkgAuth.repository.ServiceRepository;
import kabakoto.PkgAuth.repository.UserRepository;
import kabakoto.PkgAuth.service.AuditLogService;
import kabakoto.PkgAuth.config.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:*", "http://127.0.0.1:*"})
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuditLogService auditLogService;
    private final AuditLogRepository auditLogRepository;
    private final FluxRepository fluxRepository;
    private final ServiceRepository serviceRepository;

    public AuthController(AuthenticationManager authenticationManager, JwtUtil jwtUtil, UserRepository userRepository, PasswordEncoder passwordEncoder, AuditLogService auditLogService, AuditLogRepository auditLogRepository, FluxRepository fluxRepository, ServiceRepository serviceRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.auditLogService = auditLogService;
        this.auditLogRepository = auditLogRepository;
        this.fluxRepository = fluxRepository;
        this.serviceRepository = serviceRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.badRequest()
                    .body("Nom d'utilisateur déjà utilisé");
        }

        Service service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service introuvable"));

        User user = new User();
        user.setPrenom(request.getPrenom());
        user.setNom(request.getNom());
        user.setContact(request.getContact());
        user.setRole(request.getRole());
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setService(service);
        user.setActive(true);
//        user.setForcePasswordChange(true);
        user.setForcePasswordChange(request.isForcePasswordChange());
        user.setPasswordLastChanged(LocalDateTime.now());

        userRepository.save(user);

        return ResponseEntity.ok("Utilisateur créé avec succès");
    }

    /* ======================================================
       1️⃣ LOGIN
       ====================================================== */
    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request,
            HttpServletRequest httpRequest
    ) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("Utilisateur introuvable"));

        // 🚫 Compte désactivé
        if (!user.isActive()) {
            return ResponseEntity.status(403)
                    .body("Compte désactivé, veuillez contacter l'administrateur");
        }

//        String token = jwtUtil.generateToken(authentication);
        String token = jwtUtil.generateToken(
                (org.springframework.security.core.userdetails.UserDetails)
                        authentication.getPrincipal()
        );

        // 🧾 AUDIT LOGIN
        auditLogService.log(
                user.getUsername(),
                "LOGIN_SUCCESS",
                null,
                httpRequest.getRemoteAddr()
        );

        return ResponseEntity.ok(
                new AuthResponse(
                        token,
                        user.isForcePasswordChange(),
                        user.getRole()
                )
        );
    }

    /* ======================================================
       2️⃣ CHANGEMENT PASSWORD (UTILISATEUR CONNECTÉ)
       ====================================================== */
    @PutMapping("/users/password")
    public ResponseEntity<?> changeOwnPassword(
            @RequestBody ChangePasswordRequest request,
            Authentication authentication,
            HttpServletRequest httpRequest
    ) {

        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            return ResponseEntity.badRequest().body("Ancien mot de passe incorrect");
        }

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            return ResponseEntity.badRequest().body("Les mots de passe ne correspondent pas");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setForcePasswordChange(false);
        user.setPasswordLastChanged(LocalDateTime.now());
        userRepository.save(user);

        auditLogService.log(
                user.getUsername(),
                "PASSWORD_CHANGED",
                null,
                httpRequest.getRemoteAddr()
        );

        return ResponseEntity.ok("Mot de passe modifié avec succès");
    }

    /* ======================================================
       3️⃣ ADMIN CHANGE PASSWORD
       ====================================================== */
    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PutMapping("/admin/users/{username}/password")
    public ResponseEntity<?> adminChangePassword(
            @PathVariable String username,
            @RequestBody AdminChangePasswordRequest request,
            Authentication authentication,
            HttpServletRequest httpRequest
    ) {

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            return ResponseEntity.badRequest().body("Les mots de passe ne correspondent pas");
        }

        User targetUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        targetUser.setPassword(passwordEncoder.encode(request.getNewPassword()));
        targetUser.setForcePasswordChange(false);
        targetUser.setPasswordLastChanged(LocalDateTime.now());
        userRepository.save(targetUser);

        auditLogService.log(
                authentication.getName(),
                "ADMIN_PASSWORD_RESET",
                "TARGET=" + targetUser.getUsername(),
                httpRequest.getRemoteAddr()
        );

        return ResponseEntity.ok(
                "Mot de passe réinitialisé. L'utilisateur devra le changer à la prochaine connexion."
        );
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpServletRequest request) {

        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body("Token manquant");
        }

        String token = authHeader.substring(7);
        String username = jwtUtil.extractUsername(token);

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        Service service = user.getService();

        // 🔎 Dernière connexion
        LocalDateTime lastLogin = auditLogRepository
                .findFirstByUsernameAndActionOrderByCreatedAtDesc(
                        username,
                        "LOGIN_SUCCESS"
                )
                .map(AuditLog::getCreatedAt)
                .orElse(null);

        UserProfileDto dto = new UserProfileDto(
                user.getId(),
                user.getPrenom(),
                user.getNom(),
                user.getContact(),
                user.getUsername(),
                user.getRole(),
                service != null ? service.getNomService() : null,
                service != null ? service.getSigleService() : null,
                lastLogin
        );

        return ResponseEntity.ok(dto);
    }

//    // ############# FILTRAGE PAR USER ID ###################
//    @GetMapping("/flux/my")
//    public ResponseEntity<?> getMyFlux(HttpServletRequest request) {
//
//        String authHeader = request.getHeader("Authorization");
//        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
//            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
//        }
//
//        String token = authHeader.substring(7);
//        String username = jwtUtil.extractUsername(token);
//
//        User user = userRepository.findByUsername(username)
//                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
//
//        List<Flux> fluxList = fluxRepository.findByUserId(user.getId());
//
//        return ResponseEntity.ok(fluxList);
//    }



}
