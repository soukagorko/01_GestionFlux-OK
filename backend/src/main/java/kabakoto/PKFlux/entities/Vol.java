package kabakoto.PKFlux.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import kabakoto.PkgAuth.entity.User;

@Entity
@Table(name = "vols")
public class Vol {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=true, length=30, unique = true)
    private String codeVol = "NON RENSEIGNE";

    @Column(columnDefinition="TEXT")
    private String descVol;

    @Column(nullable=true, length=120)
    private String provenanceDestination = "NON RENSEIGNE";

    @Column(nullable=true, length=20)
    private String zone = "NON RENSEIGNE";

    @ManyToOne
    @JoinColumn(name = "compagnieId", nullable = false)
    private Compagnie compagnie;

    //


    public Vol() {
    }

    public Vol(Long id, String codeVol, String descVol, String provenanceDestination, String zone, Compagnie compagnie) {
        this.id = id;
        this.codeVol = codeVol;
        this.descVol = descVol;
        this.provenanceDestination = provenanceDestination;
        this.zone = zone;
        this.compagnie = compagnie;
    }
    //

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCodeVol() {
        return codeVol;
    }

    public void setCodeVol(String codeVol) {
        this.codeVol = codeVol;
    }

    public String getDescVol() {
        return descVol;
    }

    public void setDescVol(String descVol) {
        this.descVol = descVol;
    }

    public String getProvenanceDestination() {
        return provenanceDestination;
    }

    public void setProvenanceDestination(String provenanceDestination) {
        this.provenanceDestination = provenanceDestination;
    }

    public String getZone() {
        return zone;
    }

    public void setZone(String zone) {
        this.zone = zone;
    }

    public Compagnie getCompagnie() {
        return compagnie;
    }

    public void setCompagnie(Compagnie compagnie) {
        this.compagnie = compagnie;
    }
}

