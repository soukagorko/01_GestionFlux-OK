package kabakoto.PKFlux.repositories;

import kabakoto.PKFlux.entities.Vol;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface VolRepository extends JpaRepository<Vol, Long> {
    //
    Optional<Vol> findByCodeVol(String codeVol);
    //
    List<Vol> findAllByOrderByCodeVolAsc();
    //
    Optional<Vol> findByCodeVolIgnoreCase(String codeVol);
    boolean existsByCodeVolIgnoreCase(String codeVol);
    //

    // 🔎 Recherche globale
    @Query("""
        SELECT v FROM Vol v
        WHERE LOWER(v.codeVol) LIKE LOWER(CONCAT('%', :kw, '%'))
           OR LOWER(v.descVol) LIKE LOWER(CONCAT('%', :kw, '%'))
           OR LOWER(v.provenanceDestination) LIKE LOWER(CONCAT('%', :kw, '%'))
           OR LOWER(v.zone) LIKE LOWER(CONCAT('%', :kw, '%'))
           OR LOWER(v.compagnie.nomCompagnie) LIKE LOWER(CONCAT('%', :kw, '%'))
    """)
    List<Vol> search(@Param("kw") String keyword);

    // 📊 Nombre total
    @Query("SELECT COUNT(v) FROM Vol v")
    long totalVols();

    // 📊 Nombre par zone
    @Query("SELECT v.zone, COUNT(v) FROM Vol v GROUP BY v.zone")
    List<Object[]> countByZone();

    // 📦 Vols par compagnie
    @Query("SELECT v FROM Vol v ORDER BY v.compagnie.id")
    List<Vol> findAllGroupedByCompagnie();

    // 🗑 Suppression multiple
    void deleteByIdIn(List<Long> ids);
}
