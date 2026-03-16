package kabakoto.PKFlux.services;

import kabakoto.PKFlux.entities.Pays;
import kabakoto.PKFlux.repositories.PaysRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PaysService {

    private final PaysRepository paysRepository;

    public PaysService(PaysRepository paysRepository) {
        this.paysRepository = paysRepository;
    }

    public List<Pays> getAllPays() {
        return paysRepository.findAll();
    }

    public Optional<Pays> getPaysById(Long id) {
        return paysRepository.findById(id);
    }

    public Pays addOrUpdatePays(Pays pays) {
        return paysRepository.save(pays);
    }

    public void deletePays(Long id) {
        paysRepository.deleteById(id);
    }

    public void deleteMultiplePays(List<Long> ids) {
        ids.forEach(paysRepository::deleteById);
    }

    public List<Pays> search(String keyword) {
        return paysRepository.searchAll(keyword);
    }

    public List<Pays> searchByNomPays(String nomPays) {
        return paysRepository.findByNomPaysContainingIgnoreCase(nomPays);
    }

    public List<Pays> searchByCodePays(String codePays) {
        return paysRepository.findByCodePaysContainingIgnoreCase(codePays);
    }
}
