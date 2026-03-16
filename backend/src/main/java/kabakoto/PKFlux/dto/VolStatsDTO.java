package kabakoto.PKFlux.dto;

public class VolStatsDTO {

    private String zone;
    private Long total;

    public VolStatsDTO(String zone, Long total) {
        this.zone = zone;
        this.total = total;
    }

    // getters & setters

    public String getZone() {
        return zone;
    }

    public void setZone(String zone) {
        this.zone = zone;
    }

    public Long getTotal() {
        return total;
    }

    public void setTotal(Long total) {
        this.total = total;
    }
}
