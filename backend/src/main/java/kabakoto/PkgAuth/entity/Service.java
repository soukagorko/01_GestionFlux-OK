package kabakoto.PkgAuth.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor @NoArgsConstructor
@Table(name = "services")
public class Service {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;
    @Column(name = "nomService", length = 50, nullable = true)
    private String nomService;
    @Column(name = "sigleService", length = 20, nullable = false)
    private String sigleService;
    @Column(name = "descService", length = 100, nullable = false)
    private String descService;
    @Column(name = "contactService", length = 30, nullable = true)
    private String contactService;
    @Column(name = "nomChefService", length = 50, nullable = true)
    private String nomChefService;
    @Column(name = "gradeChefService", length = 50, nullable = true)
    private String gradeChefService;
    @Column(name = "fonctionChefService", length = 100, nullable = true)
    private String fonctionChefService;
    @Column(name = "statutChefService", length = 30, nullable = true)
    private String statutChefService;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomService() {
        return nomService;
    }

    public void setNomService(String nomService) {
        this.nomService = nomService;
    }

    public String getSigleService() {
        return sigleService;
    }

    public void setSigleService(String sigleService) {
        this.sigleService = sigleService;
    }

    public String getDescService() {
        return descService;
    }

    public void setDescService(String descService) {
        this.descService = descService;
    }

    public String getContactService() {
        return contactService;
    }

    public void setContactService(String contactService) {
        this.contactService = contactService;
    }

    public String getNomChefService() {
        return nomChefService;
    }

    public void setNomChefService(String nomChefService) {
        this.nomChefService = nomChefService;
    }

    public String getGradeChefService() {
        return gradeChefService;
    }

    public void setGradeChefService(String gradeChefService) {
        this.gradeChefService = gradeChefService;
    }

    public String getFonctionChefService() {
        return fonctionChefService;
    }

    public void setFonctionChefService(String fonctionChefService) {
        this.fonctionChefService = fonctionChefService;
    }

    public String getStatutChefService() {
        return statutChefService;
    }

    public void setStatutChefService(String statutChefService) {
        this.statutChefService = statutChefService;
    }
}

