package kabakoto.PKFlux.dto;

import java.util.List;

public class FluxAdminStatsResponse {

    private Long totalFlux;
    private List<StatItem> byZone;
    private List<StatItem> byPeriode;
    private List<StatItem> byDate;

    /* ========= CONSTRUCTEUR ========= */
    public FluxAdminStatsResponse(
            Long totalFlux,
            List<StatItem> byZone,
            List<StatItem> byPeriode,
            List<StatItem> byDate
    ) {
        this.totalFlux = totalFlux;
        this.byZone = byZone;
        this.byPeriode = byPeriode;
        this.byDate = byDate;
    }

    /* ========= GETTERS ========= */
    public Long getTotalFlux() {
        return totalFlux;
    }

    public List<StatItem> getByZone() {
        return byZone;
    }

    public List<StatItem> getByPeriode() {
        return byPeriode;
    }

    public List<StatItem> getByDate() {
        return byDate;
    }

    /* ========= SOUS-DTO ========= */
    public static class StatItem {

        private String label;
        private Long total;

        public StatItem(String label, Long total) {
            this.label = label;
            this.total = total;
        }

        public String getLabel() {
            return label;
        }

        public Long getTotal() {
            return total;
        }
    }
}

