package kabakoto.PkgAuth.service;

import kabakoto.PkgAuth.entity.AuditLog;
import kabakoto.PkgAuth.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    public void log(
            String username,
            String action,
            String details,
            String ipAddress
    ) {

        AuditLog log = new AuditLog();
        log.setUsername(username);
        log.setAction(action);
        log.setDetails(details);
        log.setIpAddress(ipAddress); // ✅ OBLIGATOIRE
        log.setCreatedAt(LocalDateTime.now());

        auditLogRepository.save(log);
    }

}
