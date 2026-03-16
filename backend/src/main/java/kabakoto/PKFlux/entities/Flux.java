package kabakoto.PKFlux.entities;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import kabakoto.PkgAuth.entity.Service;
import kabakoto.PkgAuth.entity.User;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "flux")
public class Flux {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(nullable = false)
    private LocalDateTime dateFlux;

    @ManyToOne
    @JoinColumn(name = "volId", nullable = false)
    private Vol vol;

    @Min(0)
    private Integer nbrePaxSn = 0;

    @Min(0)
    private Integer nbrePaxAutre = 0;

    @Column(name = "periode", nullable = true, length = 20)
    private String periode = "NON RENSEIGNE";

    @Column(name = "zone", nullable = false, length = 50)
    private String zone;

    @ManyToOne
    @JoinColumn(name = "userId", nullable = false)
    private User user;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @CreationTimestamp
    @Column(updatable = true)
    private LocalDateTime updateAt;

    // GETTER / SETTER


    public Flux() {
    }

    public Flux(Long id, LocalDateTime dateFlux, Vol vol, Integer nbrePaxSn, Integer nbrePaxAutre, String periode, String zone, User user, LocalDateTime createdAt, LocalDateTime updateAt) {
        this.id = id;
        this.dateFlux = dateFlux;
        this.vol = vol;
        this.nbrePaxSn = nbrePaxSn;
        this.nbrePaxAutre = nbrePaxAutre;
        this.periode = periode;
        this.zone = zone;
        this.user = user;
        this.createdAt = createdAt;
        this.updateAt = updateAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public @NotNull LocalDateTime getDateFlux() {
        return dateFlux;
    }

    public void setDateFlux(@NotNull LocalDateTime dateFlux) {
        this.dateFlux = dateFlux;
    }

    public Vol getVol() {
        return vol;
    }

    public void setVol(Vol vol) {
        this.vol = vol;
    }

    public @Min(0) Integer getNbrePaxSn() {
        return nbrePaxSn;
    }

    public void setNbrePaxSn(@Min(0) Integer nbrePaxSn) {
        this.nbrePaxSn = nbrePaxSn;
    }

    public @Min(0) Integer getNbrePaxAutre() {
        return nbrePaxAutre;
    }

    public void setNbrePaxAutre(@Min(0) Integer nbrePaxAutre) {
        this.nbrePaxAutre = nbrePaxAutre;
    }

    public String getPeriode() {
        return periode;
    }

    public void setPeriode(String periode) {
        this.periode = periode;
    }

    public String getZone() {
        return zone;
    }

    public void setZone(String zone) {
        this.zone = zone;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdateAt() {
        return updateAt;
    }

    public void setUpdateAt(LocalDateTime updateAt) {
        this.updateAt = updateAt;
    }
}

