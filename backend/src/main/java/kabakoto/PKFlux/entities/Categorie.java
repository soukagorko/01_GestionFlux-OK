package kabakoto.PKFlux.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "categories")
public class Categorie {

    //
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(length = 20, nullable = false)
    private String nomCategorie;
    @Column(length = 100, nullable = false)
    private String descCategorie;
    @Column(columnDefinition = "LONGTEXT")
    private String objetCategorie;
}
