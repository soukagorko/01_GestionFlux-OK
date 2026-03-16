package kabakoto.PkgAuth.controller;

import kabakoto.PkgAuth.entity.AuditLog;
import kabakoto.PkgAuth.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
@PreAuthorize("hasAuthority('ADMIN')") // 🔐 ADMIN UNIQUEMENT
public class AuditLogController {

    private final AuditLogRepository auditLogRepository;

    public AuditLogController(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    /**
     * 🔍 Liste paginée des audits (par défaut les plus récents)
     * GET /api/audit/logs?page=0&size=20
     */
    @GetMapping("/logs")
    public Page<AuditLog> getAuditLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return auditLogRepository.findAll(
                PageRequest.of(
                        page,
                        size,
                        Sort.by(Sort.Direction.DESC, "createdAt")
                )
        );
    }

    /**
     * 🔍 Audit par utilisateur
     * GET /api/audit/logs/user/{username}
     */
    @GetMapping("/logs/user/{username}")
    public Page<AuditLog> getAuditLogsByUser(
            @PathVariable String username,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return auditLogRepository.findByUsername(
                username,
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"))
        );
    }

    /**
     * 🔍 Audit par action (LOGIN_SUCCESS, LOGOUT, etc.)
     * GET /api/audit/logs/action/{action}
     */
    @GetMapping("/logs/action/{action}")
    public Page<AuditLog> getAuditLogsByAction(
            @PathVariable String action,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return auditLogRepository.findByAction(
                action,
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"))
        );
    }

    //
    //private final AuditLogRepository auditLogRepository;

    @GetMapping("/users-status")
    public List<AuditLog> getUsersStatusAudit() {

        return auditLogRepository.findByActionInOrderByCreatedAtDesc(
                List.of("USER_DEACTIVATED", "USER_ACTIVATED")
        );
    }
}
