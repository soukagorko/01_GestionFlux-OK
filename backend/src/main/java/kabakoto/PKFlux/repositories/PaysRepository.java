package kabakoto.PKFlux.repositories;

import kabakoto.PKFlux.entities.Pays;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface PaysRepository extends JpaRepository<Pays, Long> {

    List<Pays> findByNomPaysContainingIgnoreCase(String nomPays);

    List<Pays> findByCodePaysContainingIgnoreCase(String codePays);

    @Query("SELECT p FROM Pays p WHERE " +
            "LOWER(p.nomPays) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.codePays) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.nationalite) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.continent) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.zoneImmigration) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Pays> searchAll(String keyword);
}
