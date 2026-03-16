package kabakoto.PkgSPA.repositories;

import kabakoto.PkgSPA.entities.Direction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DirectionRepository extends JpaRepository<Direction, Long> {

    boolean existsBySigleDirection(String sigleDirection);
}
