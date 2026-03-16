package kabakoto.PkgSPA.entities;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name="directions")
public class Direction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;
    @Column(name = "nomDirection", length = 100, nullable = true)
    private String nomDirection;
    @Column(name = "sigleDirection", length = 20, nullable = false)
    private String sigleDirection;
    @Column(name = "descDirection", length = 100, nullable = false)
    private String descDirection;
    @Column(name = "contactDirection", length = 30, nullable = true)
    private String contactDirection;
    @Column(name = "emailDirection", length = 30, nullable = true)
    private String emailDirection;
    @Column(name = "nomChefDirection", length = 50, nullable = true)
    private String nomChefDirection;
    @Column(name = "gradeChefDirection", length = 50, nullable = true)
    private String gradeChefDirection;
    @Column(name = "fonctionChefDirection", length = 100, nullable = true)
    private String fonctionChefDirection;
    @Column(name = "statutChefDirection", length = 30, nullable = true)
    private String statutChefDirection;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomDirection() {
        return nomDirection;
    }

    public void setNomDirection(String nomDirection) {
        this.nomDirection = nomDirection;
    }

    public String getSigleDirection() {
        return sigleDirection;
    }

    public void setSigleDirection(String sigleDirection) {
        this.sigleDirection = sigleDirection;
    }

    public String getDescDirection() {
        return descDirection;
    }

    public void setDescDirection(String descDirection) {
        this.descDirection = descDirection;
    }

    public String getContactDirection() {
        return contactDirection;
    }

    public void setContactDirection(String contactDirection) {
        this.contactDirection = contactDirection;
    }

    public String getEmailDirection() {
        return emailDirection;
    }

    public void setEmailDirection(String emailDirection) {
        this.emailDirection = emailDirection;
    }

    public String getNomChefDirection() {
        return nomChefDirection;
    }

    public void setNomChefDirection(String nomChefDirection) {
        this.nomChefDirection = nomChefDirection;
    }

    public String getGradeChefDirection() {
        return gradeChefDirection;
    }

    public void setGradeChefDirection(String gradeChefDirection) {
        this.gradeChefDirection = gradeChefDirection;
    }

    public String getFonctionChefDirection() {
        return fonctionChefDirection;
    }

    public void setFonctionChefDirection(String fonctionChefDirection) {
        this.fonctionChefDirection = fonctionChefDirection;
    }

    public String getStatutChefDirection() {
        return statutChefDirection;
    }

    public void setStatutChefDirection(String statutChefDirection) {
        this.statutChefDirection = statutChefDirection;
    }
}
