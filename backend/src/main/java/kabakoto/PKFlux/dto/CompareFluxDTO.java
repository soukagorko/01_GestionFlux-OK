package kabakoto.PKFlux.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CompareFluxDTO {

    private String label;   // jour / mois / codeVol
    private Long arrivee;
    private Long depart;
    //

    public CompareFluxDTO(String label, Long depart, Long arrivee) {
        this.label = label;
        this.depart = depart;
        this.arrivee = arrivee;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public Long getArrivee() {
        return arrivee;
    }

    public void setArrivee(Long arrivee) {
        this.arrivee = arrivee;
    }

    public Long getDepart() {
        return depart;
    }

    public void setDepart(Long depart) {
        this.depart = depart;
    }
}
