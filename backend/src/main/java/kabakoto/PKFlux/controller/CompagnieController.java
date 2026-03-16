package kabakoto.PKFlux.controller;

import kabakoto.PKFlux.entities.Compagnie;
import kabakoto.PKFlux.services.CompagnieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/compagnies")
@CrossOrigin(origins = "*")
public class CompagnieController {

    @Autowired
    private CompagnieService compagnieService;

    @GetMapping
    public List<Compagnie> getAll() {
        return compagnieService.getAllCompagnies();
    }

    @PostMapping
    public Compagnie add(@RequestBody Compagnie compagnie) {
        return compagnieService.saveCompagnie(compagnie);
    }

    @PutMapping("/{id}")
    public Compagnie update(@PathVariable Long id, @RequestBody Compagnie compagnie) {
        return compagnieService.updateCompagnie(id, compagnie);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        compagnieService.deleteById(id);
    }

    @PostMapping("/delete-multiple")
    public void deleteMultiple(@RequestBody List<Long> ids) {
        compagnieService.deleteMultiple(ids);
    }

    @GetMapping("/search")
    public List<Compagnie> search(@RequestParam String keyword) {
        return compagnieService.search(keyword);
    }

    @GetMapping("/filter")
    public List<Compagnie> filterByNationalite(@RequestParam String nationalite) {
        return compagnieService.filterByNationalite(nationalite);
    }
}
