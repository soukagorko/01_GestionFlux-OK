package kabakoto.PKFlux.entities;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "audit_flux")
public class AuditFlux {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ACTION : CREATE / UPDATE / DELETE */
    @Column(nullable = false, length = 20)
    private String action;

    /* Champ modifié (si UPDATE) */
    @Column(length = 100)
    private String fieldName;

    @Column(columnDefinition = "TEXT")
    private String oldValue;

    @Column(columnDefinition = "TEXT")
    private String newValue;

    /* UTILISATEUR */
    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false, length = 100)
    private String username;

    /* FLUX CONCERNÉ */
    @Column(nullable = false)
    private Long fluxId;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime actionDate;

    //
    public AuditFlux() {
    }

    public AuditFlux(Long id, String action, String fieldName, String oldValue, String newValue, Long userId, String username, Long fluxId, LocalDateTime actionDate) {
        this.id = id;
        this.action = action;
        this.fieldName = fieldName;
        this.oldValue = oldValue;
        this.newValue = newValue;
        this.userId = userId;
        this.username = username;
        this.fluxId = fluxId;
        this.actionDate = actionDate;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public String getOldValue() {
        return oldValue;
    }

    public void setOldValue(String oldValue) {
        this.oldValue = oldValue;
    }

    public String getNewValue() {
        return newValue;
    }

    public void setNewValue(String newValue) {
        this.newValue = newValue;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Long getFluxId() {
        return fluxId;
    }

    public void setFluxId(Long fluxId) {
        this.fluxId = fluxId;
    }

    public LocalDateTime getActionDate() {
        return actionDate;
    }

    public void setActionDate(LocalDateTime actionDate) {
        this.actionDate = actionDate;
    }
}
