package kabakoto.PkgSPA.services;

import kabakoto.PkgSPA.entities.Personnel;
import kabakoto.PkgSPA.repositories.PersonnelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
//@RequiredArgsConstructor
public class PersonnelServiceImpl implements PersonnelService {

    private final PersonnelRepository repository;

    public PersonnelServiceImpl(PersonnelRepository repository) {
        this.repository = repository;
    }

    @Override
    public Personnel save(Personnel personnel) {
        return repository.save(personnel);
    }

    @Override
    public Personnel update(Long id, Personnel personnel) {
        Personnel p = findById(id);
        personnel.setId(p.getId());
        return repository.save(personnel);
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }

    @Override
    public Personnel findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Personnel introuvable"));
    }

    @Override
    public List<Personnel> findAll() {
        return repository.findAll();
    }

    @Override
    public List<Personnel> findByService(Long serviceId) {
        return repository.findByService_Id(serviceId);
    }

    @Override
    public List<Personnel> findByServiceParent(String serviceParent) {
        return repository.findByServiceParent(serviceParent);
    }

    @Override
    public List<Personnel> findByDirection(Long directionId) {
        return repository.findByDirection_Id(directionId);
    }

    @Override
    public List<Personnel> search(Long serviceId, Long directionId, Date dateArrivee, Boolean active) {
        return repository.search(serviceId, directionId, dateArrivee, active);
    }
}
