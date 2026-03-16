package kabakoto.PKFlux.controller;

import kabakoto.PKFlux.entities.Vol;
import kabakoto.PKFlux.dto.VolStatsDTO;
import kabakoto.PKFlux.services.VolService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vols")
@CrossOrigin("*")
public class VolController {

    private final VolService volService;

    public VolController(VolService volService) {
        this.volService = volService;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Vol vol) {
        try {
            return ResponseEntity.ok(volService.create(vol));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Vol vol) {
        try {
            return ResponseEntity.ok(volService.update(id, vol));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public List<Vol> getAllVols() {
        return volService.getAllVolsSorted();
    }

    @GetMapping("/{id}")
    public Vol findById(@PathVariable Long id) {
        return volService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        volService.delete(id);
    }

    // 🔎 Recherche
    @GetMapping("/search")
    public List<Vol> search(@RequestParam String keyword) {
        return volService.search(keyword);
    }

    // 📊 Stats
    @GetMapping("/total")
    public long totalVols() {
        return volService.totalVols();
    }

    @GetMapping("/stats/zones")
    public List<VolStatsDTO> volsByZone() {
        return volService.volsByZone();
    }

    // 📦 Par compagnie
    @GetMapping("/group-by-compagnie")
    public List<Vol> volsByCompagnie() {
        return volService.volsByCompagnie();
    }

    // 🗑 Suppression multiple
    @PostMapping("/delete-multiple")
    public void deleteMultiple(@RequestBody List<Long> ids) {
        volService.deleteMultiple(ids);
    }
}
