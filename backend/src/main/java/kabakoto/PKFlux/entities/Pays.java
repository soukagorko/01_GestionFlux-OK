package kabakoto.PKFlux.entities;

import jakarta.persistence.*;

import lombok.*;


@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "pays", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"nomPays"})
})
public class Pays {
    //
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(length = 50, nullable = false)
    private String nomPays;
    @Column(length = 15, nullable = true)
    private String codePays="NON RENSEIGNE";
    @Column(length = 50, nullable = true)
    private String nationalite="NON RENSEIGNE";
    @Column(length = 30, nullable = true)
    private String continent="NON RENSEIGNE";
    @Column(length = 30, nullable = true)
    private String zoneImmigration="NON RENSEIGNE";

    //


    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getNomPays() {
        return nomPays;
    }

    public void setNomPays(String nomPays) {
        this.nomPays = nomPays;
    }

    public String getCodePays() {
        return codePays;
    }

    public void setCodePays(String codePays) {
        this.codePays = codePays;
    }

    public String getNationalite() {
        return nationalite;
    }

    public void setNationalite(String nationalite) {
        this.nationalite = nationalite;
    }

    public String getContinent() {
        return continent;
    }

    public void setContinent(String continent) {
        this.continent = continent;
    }

    public String getZoneImmigration() {
        return zoneImmigration;
    }

    public void setZoneImmigration(String zoneImmigration) {
        this.zoneImmigration = zoneImmigration;
    }
}
