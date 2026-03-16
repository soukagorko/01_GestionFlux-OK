package kabakoto.PKFlux.dto;

public class BarChartDTO {
    private String label;
    private Long total;

    public BarChartDTO(String label, Long total) {
        this.label = label;
        this.total = total;
    }
    //


    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public Long getTotal() {
        return total;
    }

    public void setTotal(Long total) {
        this.total = total;
    }
}
