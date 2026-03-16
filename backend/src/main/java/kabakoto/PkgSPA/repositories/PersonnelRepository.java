package kabakoto.PkgSPA.repositories;

import kabakoto.PkgSPA.entities.Personnel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Date;
import java.util.List;

public interface PersonnelRepository extends JpaRepository<Personnel, Long> {

    // 1️⃣ Tous les personnels d’un même service
    List<Personnel> findByService_Id(Long serviceId);

    // 2️⃣ Tous les personnels d’un même service parent
    List<Personnel> findByServiceParent(String serviceParent);

    // 3️⃣ Tous les personnels d’une même direction
    List<Personnel> findByDirection_Id(Long directionId);

    // 4️⃣ Recherche combinée
    @Query("""
        SELECT p FROM Personnel p
        WHERE (:serviceId IS NULL OR p.service.id = :serviceId)
          AND (:directionId IS NULL OR p.direction.id = :directionId)
          AND (:dateArrivee IS NULL OR p.dateArrivee = :dateArrivee)
          AND (:active IS NULL OR p.active = :active)
    """)
    List<Personnel> search(
            @Param("serviceId") Long serviceId,
            @Param("directionId") Long directionId,
            @Param("dateArrivee") Date dateArrivee,
            @Param("active") Boolean active
    );
}
