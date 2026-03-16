package kabakoto.PkgAuth.repository;

import kabakoto.PkgAuth.entity.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    Page<AuditLog> findByUsername(String username, Pageable pageable);
    Page<AuditLog> findByAction(String action, Pageable pageable);
    List<AuditLog> findByActionInOrderByCreatedAtDesc(List<String> actions);

    Optional<AuditLog> findFirstByUsernameAndActionOrderByCreatedAtDesc(
            String username,
            String action
    );
}
