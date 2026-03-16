package kabakoto.PKFlux.dto;

import java.time.LocalDateTime;

public class AdminListFluxDTO {

    private Long id;
    private LocalDateTime dateFlux;

    private String codeVol;
    private String nomCompagnie;

    private String zone;
    private Integer nbrePaxSn;
    private Integer nbrePaxAutre;
    private String periode;

    private LocalDateTime createdAt;

    // UTILISATEUR
    private String prenomUtilisateur;
    private String nomUtilisateur;

    // SERVICE
    private String nomService;
    private String sigleService;
    //

    public AdminListFluxDTO() {
    }

    public AdminListFluxDTO(Long id, LocalDateTime dateFlux, String codeVol, String nomCompagnie, String zone, Integer nbrePaxSn, Integer nbrePaxAutre, String periode, LocalDateTime createdAt, String prenomUtilisateur, String nomUtilisateur, String nomService, String sigleService) {
        this.id = id;
        this.dateFlux = dateFlux;
        this.codeVol = codeVol;
        this.nomCompagnie = nomCompagnie;
        this.zone = zone;
        this.nbrePaxSn = nbrePaxSn;
        this.nbrePaxAutre = nbrePaxAutre;
        this.periode = periode;
        this.createdAt = createdAt;
        this.prenomUtilisateur = prenomUtilisateur;
        this.nomUtilisateur = nomUtilisateur;
        this.nomService = nomService;
        this.sigleService = sigleService;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public String getNomCompagnie() {
        return nomCompagnie;
    }

    public void setNomCompagnie(String nomCompagnie) {
        this.nomCompagnie = nomCompagnie;
    }

    public String getZone() {
        return zone;
    }

    public void setZone(String zone) {
        this.zone = zone;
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

    public String getPeriode() {
        return periode;
    }

    public void setPeriode(String periode) {
        this.periode = periode;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getPrenomUtilisateur() {
        return prenomUtilisateur;
    }

    public void setPrenomUtilisateur(String prenomUtilisateur) {
        this.prenomUtilisateur = prenomUtilisateur;
    }

    public String getNomUtilisateur() {
        return nomUtilisateur;
    }

    public void setNomUtilisateur(String nomUtilisateur) {
        this.nomUtilisateur = nomUtilisateur;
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
}
