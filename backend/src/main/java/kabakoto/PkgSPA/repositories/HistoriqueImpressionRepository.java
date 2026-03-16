package kabakoto.PkgSPA.repositories;

import kabakoto.PkgSPA.entities.HistoriqueImpression;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Date;
import java.util.List;

public interface HistoriqueImpressionRepository
        extends JpaRepository<HistoriqueImpression, Long> {
    List<HistoriqueImpression> findByPersonnelId(Long personnelId);
    List<HistoriqueImpression> findByDateImpressionBetween(Date start, Date end);
    //
    @Query("""
  SELECT h.typeImpression as typeImpression,
         COUNT(h) as total
  FROM HistoriqueImpression h
  GROUP BY h.typeImpression
""")
    List<ImpressionStat> countByType();


}

