package kabakoto.PKFlux.controller;

import kabakoto.PKFlux.dto.BarChartDTO;
import kabakoto.PKFlux.dto.CompareFluxDTO;
import kabakoto.PKFlux.dto.DashboardKpiDTO;
import kabakoto.PKFlux.dto.TopVolDTO;
import kabakoto.PKFlux.services.DashboardService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = {"http://localhost:*", "http://127.0.0.1:*"})
//@PreAuthorize("hasAnyAuthority('ADMIN')")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/weekly-compare")
    public List<CompareFluxDTO> weeklyCompare(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Long compagnieId
    ) {
        return dashboardService.fluxParSemaine(year, compagnieId);
    }

    @GetMapping("/monthly-compare")
    public List<CompareFluxDTO> monthlyCompare(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Long compagnieId
    ) {
        return dashboardService.fluxParMois(year, compagnieId);
    }

    @GetMapping("/top-vols-compare")
    public List<CompareFluxDTO> topVolsCompare(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Long compagnieId
    ) {
        return dashboardService.topVols(year, compagnieId);
    }

    //
    @GetMapping("/kpis")
    public DashboardKpiDTO kpis(
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Long compagnieId
    ) {
        return dashboardService.getKpis(year, compagnieId);
    }

}

