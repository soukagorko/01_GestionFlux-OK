package kabakoto.PKFlux.repositories;

import kabakoto.PKFlux.entities.Flux;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface DashboardRepository extends JpaRepository<Flux, Long> {

    /* =======================
       7 JOURS – ARRIVEE vs DEPART
    ======================= */
    @Query(value = """
        SELECT
          DAYOFWEEK(f.date_flux) AS idx,
          DAYNAME(f.date_flux)  AS label,
          SUM(CASE WHEN f.zone = 'ARRIVEE'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS arrivee,
          SUM(CASE WHEN f.zone = 'DEPART'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS depart
        FROM flux f
        JOIN vols v ON f.vol_id = v.id
        WHERE (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND (:compagnieId IS NULL OR v.compagnie_id = :compagnieId)
          AND f.date_flux >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
        GROUP BY idx, label
        ORDER BY idx
    """, nativeQuery = true)
    List<Object[]> fluxCompareParSemaine(
            @Param("year") Integer year,
            @Param("compagnieId") Long compagnieId
    );

    /* =======================
       12 MOIS – ARRIVEE vs DEPART
    ======================= */
    @Query(value = """
        SELECT
          MONTH(f.date_flux)     AS idx,
          MONTHNAME(f.date_flux) AS label,
          SUM(CASE WHEN f.zone = 'ARRIVEE'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS arrivee,
          SUM(CASE WHEN f.zone = 'DEPART'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS depart
        FROM flux f
        JOIN vols v ON f.vol_id = v.id
        WHERE (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND (:compagnieId IS NULL OR v.compagnie_id = :compagnieId)
        GROUP BY idx, label
        ORDER BY idx
    """, nativeQuery = true)
    List<Object[]> fluxCompareParMois(
            @Param("year") Integer year,
            @Param("compagnieId") Long compagnieId
    );

    /* =======================
       TOP 5 VOLS – ARRIVEE vs DEPART
    ======================= */
    @Query(value = """
        SELECT
          v.code_vol AS label,
          SUM(CASE WHEN f.zone = 'ARRIVEE'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS arrivee,
          SUM(CASE WHEN f.zone = 'DEPART'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS depart
        FROM flux f
        JOIN vols v ON f.vol_id = v.id
        WHERE (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND (:compagnieId IS NULL OR v.compagnie_id = :compagnieId)
        GROUP BY v.code_vol
        ORDER BY
          SUM(CASE WHEN f.zone = 'ARRIVEE'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END)
        +
          SUM(CASE WHEN f.zone = 'DEPART'
              THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END)
        DESC
        LIMIT 5
    """, nativeQuery = true)
    List<Object[]> topVolsCompare(
            @Param("year") Integer year,
            @Param("compagnieId") Long compagnieId
    );

    // KPI avec filtres
    @Query(value = """
    SELECT
      SUM(CASE
          WHEN DATE(f.date_flux) = CURDATE() AND f.zone = 'ARRIVEE'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS jour_arrivee,

      SUM(CASE
          WHEN DATE(f.date_flux) = CURDATE() AND f.zone = 'DEPART'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS jour_depart,

      SUM(CASE
          WHEN YEARWEEK(f.date_flux, 1) = YEARWEEK(CURDATE(), 1)
          AND f.zone = 'ARRIVEE'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS semaine_arrivee,

      SUM(CASE
          WHEN YEARWEEK(f.date_flux, 1) = YEARWEEK(CURDATE(), 1)
          AND f.zone = 'DEPART'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS semaine_depart,

      SUM(CASE
          WHEN (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND f.zone = 'ARRIVEE'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS mois_arrivee,

      SUM(CASE
          WHEN (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND f.zone = 'DEPART'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS mois_depart,

      SUM(CASE
          WHEN (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND f.zone = 'ARRIVEE'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS annee_arrivee,

      SUM(CASE
          WHEN (:year IS NULL OR YEAR(f.date_flux) = :year)
          AND f.zone = 'DEPART'
          THEN f.nbre_pax_sn + f.nbre_pax_autre ELSE 0 END) AS annee_depart

    FROM flux f
        JOIN vols v ON f.vol_id = v.id
        WHERE (:compagnieId IS NULL OR v.compagnie_id = :compagnieId)
    """, nativeQuery = true)
        Object getDashboardKpis(
                @Param("year") Integer year,
                @Param("compagnieId") Long compagnieId
        );


}
