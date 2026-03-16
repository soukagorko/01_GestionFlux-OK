package kabakoto.PkgSPA.services;

import kabakoto.PkgSPA.entities.Direction;
import kabakoto.PkgSPA.repositories.DirectionRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
//@RequiredArgsConstructor
public class DirectionService {

    private final DirectionRepository repository;

    public DirectionService(DirectionRepository repository) {
        this.repository = repository;
    }

    public Direction save(Direction direction) {
        return repository.save(direction);
    }

    public List<Direction> findAll() {
        return repository.findAll();
    }

    public Direction findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Direction non trouvée"));
    }

    public Direction update(Long id, Direction direction) {
        Direction d = findById(id);

        d.setNomDirection(direction.getNomDirection());
        d.setSigleDirection(direction.getSigleDirection());
        d.setDescDirection(direction.getDescDirection());
        d.setContactDirection(direction.getContactDirection());
        d.setEmailDirection(direction.getEmailDirection());
        d.setNomChefDirection(direction.getNomChefDirection());
        d.setGradeChefDirection(direction.getGradeChefDirection());
        d.setFonctionChefDirection(direction.getFonctionChefDirection());
        d.setStatutChefDirection(direction.getStatutChefDirection());

        return repository.save(d);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
