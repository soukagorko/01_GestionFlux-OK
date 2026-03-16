package kabakoto.PKFlux.dto;

public class TopVolDTO {
    private String codeVol;
    private Long totalPax;
    //


    public TopVolDTO(String codeVol, Long totalPax) {
        this.codeVol = codeVol;
        this.totalPax = totalPax;
    }

    public String getCodeVol() {
        return codeVol;
    }

    public void setCodeVol(String codeVol) {
        this.codeVol = codeVol;
    }

    public Long getTotalPax() {
        return totalPax;
    }

    public void setTotalPax(Long totalPax) {
        this.totalPax = totalPax;
    }
}
