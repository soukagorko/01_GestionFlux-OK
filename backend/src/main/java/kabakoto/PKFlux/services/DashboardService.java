package kabakoto.PKFlux.services;

import kabakoto.PKFlux.dto.*;
import kabakoto.PKFlux.repositories.DashboardRepository;
import kabakoto.PKFlux.repositories.FluxRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final DashboardRepository dashboardRepository;

    public DashboardService(DashboardRepository dashboardRepository) {
        this.dashboardRepository = dashboardRepository;
    }

    private Long toLong(Object o) {
        if (o == null) return 0L;
        return ((Number) o).longValue();
    }

    public List<CompareFluxDTO> fluxParSemaine(Integer year, Long compagnieId) {
        return dashboardRepository
                .fluxCompareParSemaine(year, compagnieId)
                .stream()
                .map(r -> new CompareFluxDTO(
                        r[1].toString(),
                        toLong(r[2]),
                        toLong(r[3])
                ))
                .toList();
    }

    public List<CompareFluxDTO> fluxParMois(Integer year, Long compagnieId) {
        return dashboardRepository
                .fluxCompareParMois(year, compagnieId)
                .stream()
                .map(r -> new CompareFluxDTO(
                        r[1].toString(),
                        toLong(r[2]),
                        toLong(r[3])
                ))
                .toList();
    }

    public List<CompareFluxDTO> topVols(Integer year, Long compagnieId) {
        return dashboardRepository
                .topVolsCompare(year, compagnieId)
                .stream()
                .map(r -> new CompareFluxDTO(
                        r[0].toString(),
                        toLong(r[1]),
                        toLong(r[2])
                ))
                .toList();
    }

    //
    public DashboardKpiDTO getKpis(Integer year, Long compagnieId) {

        Object[] r = (Object[]) dashboardRepository
                .getDashboardKpis(year, compagnieId);

        return new DashboardKpiDTO(
                new StatDTO(toLong(r[0]), toLong(r[1])),
                new StatDTO(toLong(r[2]), toLong(r[3])),
                new StatDTO(toLong(r[4]), toLong(r[5])),
                new StatDTO(toLong(r[6]), toLong(r[7]))
        );
    }

}

