package kabakoto.PKFlux.dto;

public class StatDTO {
    private Long arrivee;
    private Long depart;
    //


    public StatDTO(Long arrivee, Long depart) {
        this.arrivee = arrivee;
        this.depart = depart;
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
