package kabakoto.PKFlux.repositories;

import kabakoto.PKFlux.entities.Compagnie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompagnieRepository extends JpaRepository<Compagnie, Long> {

    // Recherche globale sur tous les champs
    @Query("SELECT c FROM Compagnie c WHERE " +
            "LOWER(c.nomCompagnie) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(c.sigleCompagnie) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(c.nationaliteCompagnie) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(c.descCompagnie) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Compagnie> searchGlobal(String keyword);

    // Recherche par nationalité
    List<Compagnie> findByNationaliteCompagnieIgnoreCase(String nationaliteCompagnie);
}
