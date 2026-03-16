package kabakoto.PKFlux.repositories;

import kabakoto.PKFlux.dto.FluxAdminStatsResponse;
import kabakoto.PKFlux.dto.FluxStatDto;
import kabakoto.PKFlux.entities.Flux;
import kabakoto.PKFlux.entities.Vol;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FluxRepository extends JpaRepository<Flux, Long> {
    List<Flux> findByUserId(Long userId);// OK-OLD1
    // ✅ version triée par dateFlux décroissante
    List<Flux> findByUserIdOrderByDateFluxDesc(Long userId);// OK-OLD2

    @Query("""
    SELECT DISTINCT f
    FROM Flux f
    JOIN FETCH f.vol v
    JOIN FETCH v.compagnie c
    JOIN FETCH f.user u
    JOIN FETCH u.service s
    WHERE u.id = :userId
    ORDER BY f.dateFlux DESC
""")
    List<Flux> findByUserIdOrderByDateFluxDescWithDetails(@Param("userId") Long userId);


    @Query("SELECT f FROM Flux f JOIN FETCH f.vol")
    List<Flux> findAllWithVol();

    // ALL LIST FLUX
    List<Flux> findAllByOrderByIdAsc();

    // ADMIN LIST FLUX
    @Query("""
        SELECT f FROM Flux f
        JOIN FETCH f.vol v
        JOIN FETCH f.user u
        JOIN FETCH u.service s
        ORDER BY f.dateFlux DESC
    """)
    List<Flux> findAllAdmin();

    @Query("""
        SELECT f
        FROM Flux f
        JOIN FETCH f.vol v
        JOIN FETCH v.compagnie c
        JOIN FETCH f.user u
        JOIN FETCH u.service s
        ORDER BY f.dateFlux DESC
    """)
    List<Flux> findAllOrderByDateFluxDescWithDetails();

    @Query("""
        SELECT f FROM Flux f
        JOIN FETCH f.vol
        JOIN FETCH f.user u
        JOIN FETCH u.service
        ORDER BY f.dateFlux DESC
    """)
    List<Flux> findAllOrderByDateDesc();

    //
    @Query("""
       SELECT f FROM Flux f
       JOIN FETCH f.user u
       JOIN FETCH u.service s
       WHERE s.id = :serviceId
       ORDER BY f.dateFlux DESC
    """)
    List<Flux> findByServiceIdOrderByDateDesc(@Param("serviceId") Long serviceId);
    //
    @Query("""
           SELECT f FROM Flux f
           WHERE f.user.id = :userId
           ORDER BY f.dateFlux DESC
        """)
    List<Flux> findByUserIdOrderByDateDesc(@Param("userId") Long userId);

}


