package kabakoto.PKFlux.dto;

import java.time.LocalDateTime;

// FluxRequestDto.java
public class FluxRequestDto {

    private LocalDateTime dateFlux;
    private String codeVol;
    private String zone;
    private String periode;
    private Integer nbrePaxSn;
    private Integer nbrePaxAutre;

    // getters / setters

    public LocalDateTime getDateFlux() {
        return dateFlux;
    }

    public void setDateFlux(LocalDateTime dateFlux) {
        this.dateFlux = dateFlux;
    }

    public String getCodeVol() {
        return codeVol;
    }

    public void setCodeVol(String codeVol) {
        this.codeVol = codeVol;
    }

    public String getZone() {
        return zone;
    }

    public void setZone(String zone) {
        this.zone = zone;
    }

    public String getPeriode() {
        return periode;
    }

    public void setPeriode(String periode) {
        this.periode = periode;
    }

    public Integer getNbrePaxSn() {
        return nbrePaxSn;
    }

    public void setNbrePaxSn(Integer nbrePaxSn) {
        this.nbrePaxSn = nbrePaxSn;
    }

    public Integer getNbrePaxAutre() {
        return nbrePaxAutre;
    }

    public void setNbrePaxAutre(Integer nbrePaxAutre) {
        this.nbrePaxAutre = nbrePaxAutre;
    }
}
