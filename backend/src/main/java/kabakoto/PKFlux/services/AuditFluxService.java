package kabakoto.PKFlux.services;

import jakarta.transaction.Transactional;
import kabakoto.PKFlux.entities.AuditFlux;
import kabakoto.PKFlux.entities.Flux;
import kabakoto.PKFlux.repositories.AuditFluxRepository;
import kabakoto.PkgAuth.entity.User;
import org.springframework.stereotype.Service;

import java.util.Objects;

@Service
//@RequiredArgsConstructor
@Transactional
public class AuditFluxService {

    private final AuditFluxRepository auditFluxRepository;

    public AuditFluxService(AuditFluxRepository auditFluxRepository) {
        this.auditFluxRepository = auditFluxRepository;
    }

    /* ===== CREATE / DELETE ===== */
    public void logSimple(String action, Flux flux, User user) {

        AuditFlux audit = new AuditFlux();
        audit.setAction(action);
        audit.setFluxId(flux.getId());
        audit.setUserId(user.getId());
        audit.setUsername(user.getUsername());

        auditFluxRepository.save(audit);
    }

    /* ===== UPDATE ===== */
    public void logUpdate(Flux before, Flux after, User user) {

//        compareAndLog("dateFlux",
//                before.getDateFlux(), after.getDateFlux(), before.getId(), user);
//
//        compareAndLog("codeVol",
//                before.getCodeVol(), after.getCodeVol(), before.getId(), user);
//
//        compareAndLog("nomVol",
//                before.getNomVol(), after.getNomVol(), before.getId(), user);
//
//        compareAndLog("zone",
//                before.getZone(), after.getZone(), before.getId(), user);
//
//        compareAndLog("periode",
//                before.getPeriode(), after.getPeriode(), before.getId(), user);
//
//        compareAndLog("nbrePaxSn",
//                before.getNbrePaxSn(), after.getNbrePaxSn(), before.getId(), user);
//
//        compareAndLog("nbrePaxAutre",
//                before.getNbrePaxAutre(), after.getNbrePaxAutre(), before.getId(), user);
    }

    private void compareAndLog(String field, Object oldVal, Object newVal,
                               Long fluxId, User user) {

        if (Objects.equals(oldVal, newVal)) return;

        AuditFlux audit = new AuditFlux();
        audit.setAction("UPDATE");
        audit.setFieldName(field);
        audit.setOldValue(oldVal != null ? oldVal.toString() : null);
        audit.setNewValue(newVal != null ? newVal.toString() : null);
        audit.setFluxId(fluxId);
        audit.setUserId(user.getId());
        audit.setUsername(user.getUsername());

        auditFluxRepository.save(audit);
    }
}

