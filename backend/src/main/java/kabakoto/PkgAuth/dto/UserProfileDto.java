package kabakoto.PkgAuth.dto;

import java.time.LocalDateTime;

public class UserProfileDto {

    private Long id;
    private String prenom;
    private String nom;
    private String contact;
    private String username;
    private String role;

    private String nomService;
    private String sigleService;

    private LocalDateTime lastLoginAt;

    public UserProfileDto(Long id, String prenom, String nom, String contact,
                          String username, String role,
                          String nomService, String sigleService,
                          LocalDateTime lastLoginAt) {
        this.id = id;
        this.prenom = prenom;
        this.nom = nom;
        this.contact = contact;
        this.username = username;
        this.role = role;
        this.nomService = nomService;
        this.sigleService = sigleService;
        this.lastLoginAt = lastLoginAt;
    }

    // getters


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getContact() {
        return contact;
    }

    public void setContact(String contact) {
        this.contact = contact;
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

    public LocalDateTime getLastLoginAt() {
        return lastLoginAt;
    }

    public void setLastLoginAt(LocalDateTime lastLoginAt) {
        this.lastLoginAt = lastLoginAt;
    }
}
