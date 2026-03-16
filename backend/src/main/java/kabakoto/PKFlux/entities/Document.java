package kabakoto.PKFlux.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "documents")
public class Document {
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(length = 50, nullable = false)
    private String nomDocument;
    @Column(length = 50, nullable = false)
    private String descDocument;
    @Column(columnDefinition = "LONGTEXT")
    private String objetDocument;

//    @ManyToOne
//    @JoinColumn(name = "pays_id", nullable = false)
//    private Pays pays;
}
