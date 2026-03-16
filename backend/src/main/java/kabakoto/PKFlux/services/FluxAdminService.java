package kabakoto.PKFlux.services;

import jakarta.persistence.EntityNotFoundException;
import kabakoto.PKFlux.dto.FluxAdminUpdateRequest;
import kabakoto.PKFlux.entities.Flux;
import kabakoto.PKFlux.repositories.FluxRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
public class FluxAdminService {

    private final FluxRepository fluxRepository;

    public FluxAdminService(FluxRepository fluxRepository) {
        this.fluxRepository = fluxRepository;
    }

//    public Flux updateFluxAsAdmin(Long id, FluxAdminUpdateRequest dto) {
//
//        Flux flux = fluxRepository.findById(id)
//                .orElseThrow(() -> new EntityNotFoundException("Flux non trouvé"));
//
//        flux.setDateFlux(dto.getDateFlux());
//        flux.setVol(dto.getVol());
//        flux.setNomVol(dto.getNomVol());
//        flux.setZone(dto.getZone());
//        flux.setPeriode(dto.getPeriode());
//        flux.setNbrePaxSn(dto.getNbrePaxSn());
//        flux.setNbrePaxAutre(dto.getNbrePaxAutre());
//
//        return fluxRepository.save(flux);
//    }
}

