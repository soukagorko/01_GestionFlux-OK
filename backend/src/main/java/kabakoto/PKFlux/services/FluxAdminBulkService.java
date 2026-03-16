package kabakoto.PKFlux.services;

import jakarta.transaction.Transactional;
import kabakoto.PKFlux.dto.BulkDeleteRequest;
import kabakoto.PKFlux.repositories.FluxRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
public class FluxAdminBulkService {

    private final FluxRepository fluxRepository;

    public FluxAdminBulkService(FluxRepository fluxRepository) {
        this.fluxRepository = fluxRepository;
    }

    @Transactional
    public void deleteFluxBulk(BulkDeleteRequest request) {
        fluxRepository.deleteAllById(request.getIds());
    }
}

