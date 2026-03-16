package kabakoto.PkgSPA.services;

import kabakoto.PkgSPA.entities.Personnel;

import java.util.Date;
import java.util.List;

public interface PersonnelService {

    Personnel save(Personnel personnel);
    Personnel update(Long id, Personnel personnel);
    void delete(Long id);

    Personnel findById(Long id);
    List<Personnel> findAll();

    List<Personnel> findByService(Long serviceId);
    List<Personnel> findByServiceParent(String serviceParent);
    List<Personnel> findByDirection(Long directionId);

    List<Personnel> search(Long serviceId, Long directionId, Date dateArrivee, Boolean active);
}
