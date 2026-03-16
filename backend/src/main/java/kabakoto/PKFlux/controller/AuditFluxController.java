package kabakoto.PKFlux.controller;

import kabakoto.PKFlux.entities.AuditFlux;
import kabakoto.PKFlux.repositories.AuditFluxRepository;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/audit/flux")
@PreAuthorize("hasAnyAuthority('ADMIN')")
public class AuditFluxController {

    private final AuditFluxRepository auditFluxRepository;

    public AuditFluxController(AuditFluxRepository auditFluxRepository) {
        this.auditFluxRepository = auditFluxRepository;
    }

    @GetMapping("/all")
    public List<AuditFlux> all() {
        return auditFluxRepository.findAll(Sort.by(Sort.Direction.DESC, "actionDate"));
    }

    /* ===== AUDIT PAR FLUX ===== */
    @GetMapping("/by-flux/{fluxId}")
    public List<AuditFlux> getByFlux(@PathVariable Long fluxId) {
        return auditFluxRepository.findByFluxIdOrderByActionDateDesc(fluxId);
    }

//    /* ===== AUDIT PAR UTILISATEUR ===== */
//    @GetMapping("/by-user/{userId}")
//    public List<AuditFlux> getByUser(@PathVariable Long userId) {
//        return auditFluxRepository.findByUserIdOrderByActionDateDesc(userId);
//    }
}

