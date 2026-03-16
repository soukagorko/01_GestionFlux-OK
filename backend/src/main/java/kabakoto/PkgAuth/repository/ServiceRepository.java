package kabakoto.PkgAuth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceRepository extends JpaRepository <kabakoto.PkgAuth.entity.Service, Long> {
    List<Service> findByNomService(String nomService);
    Optional<Service> findBySigleService(String sigleService);
}

