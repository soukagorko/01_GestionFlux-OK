package kabakoto.PKFlux.entities;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "compagnies")
public class Compagnie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, unique=true, length=50)
    private String nomCompagnie;

    @Column(nullable=false, length=20)
    private String sigleCompagnie;

    @Column(nullable=true, length=150)
    private String nationaliteCompagnie = "NON RENSEIGNE";

    @Column(nullable=true, length=150)
    private String descCompagnie = "NON RENSEIGNE";

    //


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomCompagnie() {
        return nomCompagnie;
    }

    public void setNomCompagnie(String nomCompagnie) {
        this.nomCompagnie = nomCompagnie;
    }

    public String getSigleCompagnie() {
        return sigleCompagnie;
    }

    public void setSigleCompagnie(String sigleCompagnie) {
        this.sigleCompagnie = sigleCompagnie;
    }

    public String getNationaliteCompagnie() {
        return nationaliteCompagnie;
    }

    public void setNationaliteCompagnie(String nationaliteCompagnie) {
        this.nationaliteCompagnie = nationaliteCompagnie;
    }

    public String getDescCompagnie() {
        return descCompagnie;
    }

    public void setDescCompagnie(String descCompagnie) {
        this.descCompagnie = descCompagnie;
    }
}

