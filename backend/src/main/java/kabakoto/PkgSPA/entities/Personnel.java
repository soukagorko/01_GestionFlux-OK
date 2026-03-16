package kabakoto.PkgSPA.entities;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import kabakoto.PkgAuth.entity.Service;
import lombok.Data;

import java.util.Date;

@Data
@Entity
@Table(name="personnels")
public class Personnel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "matriculePersonnel", length = 20, nullable = false, unique = true)
    private String matriculePersonnel;
    @Column(name = "prenomPersonnel", length = 50, nullable = false)
    private String prenomPersonnel;
    @Column(name = "nomPersonnel", length = 50, nullable = false)
    private String nomPersonnel;
    @Column(name = "adressePersonnel", length = 50, nullable = true)
    private String adressePersonnel;
    @Column(name = "contactPersonnel", length = 50, nullable = true)
    private String contactPersonnel;
    @Column(name = "emailPersonnel", length = 50, nullable = true)
    private String emailPersonnel;
    @Column(name = "photoPersonnel", length = 50, nullable = true)
    private String photoPersonnel;

    @ManyToOne
    @JoinColumn(name="service_id")
    private Service service;

    @Column(name = "serviceParent", length = 50, nullable = true)
    private String serviceParent;

    @Column(name = "sigleServiceParent", length = 10, nullable = true)
    private String sigleServiceParent;

    @ManyToOne
    @JoinColumn(name="direction_id")
    private Direction direction;

    @NotNull
    @JsonFormat(pattern = "yyyy-MM")
    @Column(nullable = false)
    private Date dateArrivee;

    private boolean active = true;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMatriculePersonnel() {
        return matriculePersonnel;
    }

    public void setMatriculePersonnel(String matriculePersonnel) {
        this.matriculePersonnel = matriculePersonnel;
    }

    public String getPrenomPersonnel() {
        return prenomPersonnel;
    }

    public void setPrenomPersonnel(String prenomPersonnel) {
        this.prenomPersonnel = prenomPersonnel;
    }

    public String getNomPersonnel() {
        return nomPersonnel;
    }

    public void setNomPersonnel(String nomPersonnel) {
        this.nomPersonnel = nomPersonnel;
    }

    public String getAdressePersonnel() {
        return adressePersonnel;
    }

    public void setAdressePersonnel(String adressePersonnel) {
        this.adressePersonnel = adressePersonnel;
    }

    public String getContactPersonnel() {
        return contactPersonnel;
    }

    public void setContactPersonnel(String contactPersonnel) {
        this.contactPersonnel = contactPersonnel;
    }

    public String getEmailPersonnel() {
        return emailPersonnel;
    }

    public void setEmailPersonnel(String emailPersonnel) {
        this.emailPersonnel = emailPersonnel;
    }

    public String getPhotoPersonnel() {
        return photoPersonnel;
    }

    public void setPhotoPersonnel(String photoPersonnel) {
        this.photoPersonnel = photoPersonnel;
    }

    public Service getService() {
        return service;
    }

    public void setService(Service service) {
        this.service = service;
    }

    public String getServiceParent() {
        return serviceParent;
    }

    public void setServiceParent(String serviceParent) {
        this.serviceParent = serviceParent;
    }

    public String getSigleServiceParent() {
        return sigleServiceParent;
    }

    public void setSigleServiceParent(String sigleServiceParent) {
        this.sigleServiceParent = sigleServiceParent;
    }

    public Direction getDirection() {
        return direction;
    }

    public void setDirection(Direction direction) {
        this.direction = direction;
    }

    public @NotNull Date getDateArrivee() {
        return dateArrivee;
    }

    public void setDateArrivee(@NotNull Date dateArrivee) {
        this.dateArrivee = dateArrivee;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
