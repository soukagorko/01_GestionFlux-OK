package kabakoto.PkgSPA.entities;

import jakarta.persistence.*;

import java.util.Date;

@Entity
@Table(name = "historique_impressions")
public class HistoriqueImpression {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "username", length = 50, nullable = true)
    private String username;       // utilisateur connecté
    @Column(name = "role", length = 50, nullable = true)
    private String role;            // ADMIN / RH
    @Column(name = "type_mpression", length = 100, nullable = true)
    private String typeImpression;  // BADGE_RECTO, BADGE_VERSO, RECTO_VERSO, FICHE
    private String page;            // PersonnelDetail

    @Temporal(TemporalType.TIMESTAMP)
    private Date dateImpression;

    @ManyToOne
    @JoinColumn(name = "personnel_id")
    private Personnel personnel;

    // getters & setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getTypeImpression() {
        return typeImpression;
    }

    public void setTypeImpression(String typeImpression) {
        this.typeImpression = typeImpression;
    }

    public String getPage() {
        return page;
    }

    public void setPage(String page) {
        this.page = page;
    }

    public Date getDateImpression() {
        return dateImpression;
    }

    public void setDateImpression(Date dateImpression) {
        this.dateImpression = dateImpression;
    }

    public Personnel getPersonnel() {
        return personnel;
    }

    public void setPersonnel(Personnel personnel) {
        this.personnel = personnel;
    }
}
