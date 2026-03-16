package kabakoto.PkgAuth.controller;

import kabakoto.PkgAuth.dto.UserStatusRequest;
import kabakoto.PkgAuth.dto.UserUpdateRequest;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.repository.ServiceRepository;
import kabakoto.PkgAuth.repository.UserRepository;
import kabakoto.PkgAuth.service.AuditLogService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@PreAuthorize("hasAnyAuthority('ADMIN')")
public class UserController {

    private final UserRepository userRepository;
    private final ServiceRepository serviceRepository;
    private final AuditLogService auditLogService;

    public UserController(UserRepository userRepository, ServiceRepository serviceRepository, AuditLogService auditLogService) {
        this.userRepository = userRepository;
        this.serviceRepository = serviceRepository;
        this.auditLogService = auditLogService;
    }

    /* =========================
       1️⃣ LISTE DES UTILISATEURS
       ========================= */
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /* =========================
       2️⃣ MODIFIER UTILISATEUR (SANS PASSWORD)
       ========================= */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(
            @PathVariable Long id,
            @RequestBody UserUpdateRequest req,
            Authentication authentication,
            HttpServletRequest httpRequest
    ) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Utilisateur introuvable"));

        user.setPrenom(req.getPrenom());
        user.setNom(req.getNom());
        user.setContact(req.getContact());
        user.setUsername(req.getUsername());
        user.setRole(req.getRole());
        user.setActive(req.isActive());

        if (req.getServiceId() != null) {
            user.setService(
                    serviceRepository.findById(req.getServiceId())
                            .orElseThrow(() ->
                                    new RuntimeException("Service introuvable"))
            );
        }

        userRepository.save(user);

        // 🧾 AUDIT
        auditLogService.log(
                authentication.getName(),
                "USER_UPDATED",
                "TARGET=" + user.getUsername(),
                httpRequest.getRemoteAddr()
        );

        return ResponseEntity.ok("Utilisateur modifié avec succès");
    }

    /* =========================
       3️⃣ ACTIVER / DÉSACTIVER UTILISATEUR (SOFT DELETE)
       ========================= */
    @PutMapping("/{id}/status")
    public ResponseEntity<?> changeUserStatus(
            @PathVariable Long id,
            @RequestBody UserStatusRequest request,
            Authentication authentication,
            HttpServletRequest httpRequest
    ) {

        User currentAdmin = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("Administrateur introuvable"));

        User targetUser = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Utilisateur introuvable"));

        // 🚫 ADMIN ne peut pas se désactiver lui-même
        if (currentAdmin.getId().equals(targetUser.getId())) {
            return ResponseEntity.badRequest()
                    .body("Vous ne pouvez pas désactiver votre propre compte");
        }

        targetUser.setActive(request.isActive());
        userRepository.save(targetUser);

        // 🧾 AUDIT
        auditLogService.log(
                currentAdmin.getUsername(),
                request.isActive() ? "USER_ACTIVATED" : "USER_DEACTIVATED",
                "TARGET=" + targetUser.getUsername(),
                httpRequest.getRemoteAddr()
        );

        return ResponseEntity.ok(
                request.isActive()
                        ? "Utilisateur activé avec succès"
                        : "Utilisateur désactivé avec succès"
        );
    }
}
