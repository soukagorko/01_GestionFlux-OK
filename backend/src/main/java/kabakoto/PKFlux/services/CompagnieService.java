package kabakoto.PKFlux.services;

import kabakoto.PKFlux.entities.Compagnie;
import kabakoto.PKFlux.repositories.CompagnieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CompagnieService {

    @Autowired
    private CompagnieRepository compagnieRepository;

    public List<Compagnie> getAllCompagnies() {
        return compagnieRepository.findAll();
    }

    public Compagnie saveCompagnie(Compagnie compagnie) {
        return compagnieRepository.save(compagnie);
    }

    public Compagnie updateCompagnie(Long id, Compagnie compagnie) {
        Compagnie existing = compagnieRepository.findById(id).orElseThrow(() -> new RuntimeException("Compagnie introuvable"));
        existing.setNomCompagnie(compagnie.getNomCompagnie());
        existing.setSigleCompagnie(compagnie.getSigleCompagnie());
        existing.setNationaliteCompagnie(compagnie.getNationaliteCompagnie());
        existing.setDescCompagnie(compagnie.getDescCompagnie());
        return compagnieRepository.save(existing);
    }

    public void deleteById(Long id) {
        compagnieRepository.deleteById(id);
    }

    public void deleteMultiple(List<Long> ids) {
        compagnieRepository.deleteAllById(ids);
    }

    public List<Compagnie> search(String keyword) {
        return compagnieRepository.searchGlobal(keyword);
    }

    public List<Compagnie> filterByNationalite(String nationalite) {
        return compagnieRepository.findByNationaliteCompagnieIgnoreCase(nationalite);
    }
}
