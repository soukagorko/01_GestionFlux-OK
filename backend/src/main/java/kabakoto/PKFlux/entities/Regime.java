package kabakoto.PKFlux.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "regimes")
public class Regime {
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(columnDefinition = "LONGTEXT")
    private String nomRegime;
    @Column(length = 50, nullable = true)
    private String descRegime;
    @Column(columnDefinition = "LONGTEXT")
    private String objetRegime;
    @Column(columnDefinition = "LONGTEXT")
    private String document;

//    @ManyToOne
//    @JoinColumn(name = "pays_id", nullable = false)
//    private Pays pays;

    @Column(length = 50, nullable = false)
    private String pays;

    @Column(length = 50, nullable = false)
    private String categorie;
}
