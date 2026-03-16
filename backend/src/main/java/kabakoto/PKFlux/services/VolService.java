package kabakoto.PKFlux.services;

import kabakoto.PKFlux.entities.Vol;
import kabakoto.PKFlux.dto.VolStatsDTO;
import kabakoto.PKFlux.repositories.VolRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class VolService {

    private final VolRepository volRepository;

    public VolService(VolRepository volRepository) {
        this.volRepository = volRepository;
    }

    /* ================= AJOUT ================= */
    public Vol create(Vol vol) {

        if (vol.getCodeVol() != null &&
                volRepository.existsByCodeVolIgnoreCase(vol.getCodeVol())) {
            throw new IllegalArgumentException(
                    "Le code vol '" + vol.getCodeVol() + "' existe déjà"
            );
        }
        return volRepository.save(vol);
    }

    /* ================= MODIFICATION ================= */
    public Vol update(Long id, Vol vol) {

        Vol existing = volRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vol introuvable"));

        if (vol.getCodeVol() != null &&
                !vol.getCodeVol().equalsIgnoreCase(existing.getCodeVol())) {

            boolean exists = volRepository.existsByCodeVolIgnoreCase(vol.getCodeVol());
            if (exists) {
                throw new IllegalArgumentException(
                        "Le code vol '" + vol.getCodeVol() + "' existe déjà"
                );
            }
        }

        existing.setCodeVol(vol.getCodeVol());
        existing.setDescVol(vol.getDescVol());
        existing.setProvenanceDestination(vol.getProvenanceDestination());
        existing.setZone(vol.getZone());
        existing.setCompagnie(vol.getCompagnie());

        return volRepository.save(existing);
    }

//    public Vol save(Vol vol) {
//        return volRepository.save(vol);
//    }

//    public List<Vol> findAll() {
//        return volRepository.findAll();
//    }

    public List<Vol> getAllVolsSorted() {
        return volRepository.findAllByOrderByCodeVolAsc();
    }

    public Vol findById(Long id) {
        return volRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vol introuvable"));
    }

    public void delete(Long id) {
        volRepository.deleteById(id);
    }

    public void deleteMultiple(List<Long> ids) {
        volRepository.deleteByIdIn(ids);
    }

    public List<Vol> search(String keyword) {
        return volRepository.search(keyword);
    }

    public long totalVols() {
        return volRepository.totalVols();
    }

    public List<VolStatsDTO> volsByZone() {
        List<Object[]> data = volRepository.countByZone();
        List<VolStatsDTO> result = new ArrayList<>();
        for (Object[] row : data) {
            result.add(new VolStatsDTO((String) row[0], (Long) row[1]));
        }
        return result;
    }

    public List<Vol> volsByCompagnie() {
        return volRepository.findAllGroupedByCompagnie();
    }
}
