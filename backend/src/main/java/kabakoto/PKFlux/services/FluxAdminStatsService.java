package kabakoto.PKFlux.services;

import kabakoto.PKFlux.dto.FluxAdminStatsResponse;
import kabakoto.PKFlux.repositories.FluxRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service

public class FluxAdminStatsService {

    private final FluxRepository fluxRepository;

    public FluxAdminStatsService(FluxRepository fluxRepository) {
        this.fluxRepository = fluxRepository;
    }
//
//    public FluxAdminStatsResponse getGlobalStats() {
//
//        return new FluxAdminStatsResponse(
//                fluxRepository.countAllFlux(),
//                fluxRepository.adminCountByZone(),
//                fluxRepository.adminCountByPeriode(),
//                fluxRepository.adminCountByDate()
//        );
//    }
}

