package kabakoto.PkgAuth.service;

import org.springframework.stereotype.Service;

@Service
//@RequiredArgsConstructor
public class UserService {

//    private final UserRepository userRepository;
//    private final PasswordEncoder passwordEncoder;
//    private final RefreshTokenService refreshTokenService;
//    private final AuditLogService auditLogService;
//
//    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, RefreshTokenService refreshTokenService, AuditLogService auditLogService) {
//        this.userRepository = userRepository;
//        this.passwordEncoder = passwordEncoder;
//        this.refreshTokenService = refreshTokenService;
//        this.auditLogService = auditLogService;
//    }
//
//    private UserDTO toDTO(User u){
//        UserDTO dto = new UserDTO();
//        dto.setId(u.getId());
//        dto.setPrenom(u.getPrenom());
//        dto.setNom(u.getNom());
//        dto.setUsername(u.getUsername());
////        dto.setEmail(u.getEmail());
//        dto.setRole(u.getRole());
//        dto.setActive(u.isActive());
//        return dto;
//    }
//
//    public List<UserDTO> findAll() {
//        return userRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
//    }
//
//    public UserDTO findById(Long id){
//        return userRepository.findById(id).map(this::toDTO).orElse(null);
//    }
//
//    public UserDTO create(User user){ // careful: password should be provided already encoded or encode here
//        user.setPassword(passwordEncoder.encode(user.getPassword()));
//        User saved = userRepository.save(user);
//        return toDTO(saved);
//    }
//
//    @Transactional
//    public UserDTO update(Long id, UpdateUserDTO dto){
//        User u = userRepository.findById(id).orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
//        // update fields except password
//        u.setPrenom(dto.getPrenom());
//        u.setNom(dto.getNom());
////        u.setEmail(dto.getEmail());
//        u.setUsername(dto.getUsername());
//        u.setRole(dto.getRole());
//        u.setActive(dto.isActive());
//        // userRepo.save(u); not required inside @Transactional
//        return toDTO(u);
//    }
//
//    public void delete(Long id){
//        userRepository.deleteById(id);
//    }
//
//
//    /* ======================================================
//       UTILISATEUR CONNECTÉ — change SON propre mot de passe
//       ====================================================== */
//    @Transactional
//    public void changeOwnPassword(ChangePasswordRequest dto, String ipAddress) {
//
//        if (!dto.getNewPassword().equals(dto.getConfirmPassword())) {
//            throw new IllegalArgumentException("Les mots de passe ne correspondent pas");
//        }
//
//        // Politique de sécurité
//        PasswordPolicyValidator.validate(dto.getNewPassword());
//
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        String username = auth.getName();
//
//        User user = userRepository.findByUsername(username)
//                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
//
//        if (!passwordEncoder.matches(dto.getOldPassword(), user.getPassword())) {
//            throw new IllegalArgumentException("Ancien mot de passe incorrect");
//        }
//
//        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
//        userRepository.save(user);
//
//        // Invalidation de TOUTES les sessions (refresh tokens)
//        refreshTokenService.deleteAllByUser(user);
//
//        // Audit log
//        auditLogService.log(
//                username,
//                "CHANGE_OWN_PASSWORD",
//                username,
//                ipAddress
//        );
//    }
//
//    /* ======================================================
//       ADMIN — change le mot de passe d’un utilisateur
//       ====================================================== */
//    @Transactional
//    public void adminChangeUserPassword(
//            Long userId,
//            AdminChangePasswordDTO dto,
//            String adminUsername,
//            String ipAddress
//    ) {
//
//        if (!dto.getNewPassword().equals(dto.getConfirmPassword())) {
//            throw new IllegalArgumentException("Les mots de passe ne correspondent pas");
//        }
//
//        PasswordPolicyValidator.validate(dto.getNewPassword());
//
//        User user = userRepository.findById(userId)
//                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
//
//        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
//        userRepository.save(user);
//
//        // Invalidation des sessions utilisateur
//        refreshTokenService.deleteAllByUser(user);
//
//        // Audit log
//        auditLogService.log(
//                adminUsername,
//                "ADMIN_CHANGE_PASSWORD",
//                user.getUsername(),
//                ipAddress
//        );
//    }
//
//    // #################### 3 ######################
//    @Transactional
//    public void toggleUserStatus(
//            Long userId,
//            boolean active,
//            String adminUsername,
//            String ipAddress
//    ) {
//        User user = userRepository.findById(userId)
//                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
//
//        user.setActive(active);
//        userRepository.save(user);
//
//        // Invalidation immédiate des sessions si désactivation
//        if (!active) {
//            refreshTokenService.deleteAllByUser(user);
//        }
//
//        auditLogService.log(
//                adminUsername,
//                active ? "ADMIN_ACTIVATE_USER" : "ADMIN_DEACTIVATE_USER",
//                user.getUsername(),
//                ipAddress
//        );
//    }

}
