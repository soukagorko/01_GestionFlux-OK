package kabakoto.PKFlux.repositories;

import kabakoto.PKFlux.entities.AuditFlux;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AuditFluxRepository extends JpaRepository<AuditFlux, Long> {

    List<AuditFlux> findByFluxIdOrderByActionDateDesc(Long fluxId);

    List<AuditFlux> findByUserIdOrderByActionDateDesc(Long userId);
}
