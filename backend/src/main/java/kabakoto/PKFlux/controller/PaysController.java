//package kabakoto.PKFlux.controller;
//
//import kabakoto.PKFlux.entities.Pays;
//import kabakoto.PKFlux.services.PaysService;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//import java.util.List;
//import java.util.Optional;
//
//@RestController
//@RequestMapping("/api/pays")
//@CrossOrigin(origins = "*")
//public class PaysController {
//
//    private final PaysService paysService;
//
//    public PaysController(PaysService paysService) {
//        this.paysService = paysService;
//    }
//
//    // ✅ Liste complète
//    @GetMapping
//    public List<Pays> getAllPays() {
//        return paysService.getAllPays();
//    }
//
//    // ✅ Recherche globale
//    @GetMapping("/search")
//    public List<Pays> search(@RequestParam String keyword) {
//        return paysService.search(keyword);
//    }
//
//    // ✅ Recherche par nomPays
//    @GetMapping("/search/nom")
//    public List<Pays> searchByNomPays(@RequestParam String nom) {
//        return paysService.searchByNomPays(nom);
//    }
//
//    // ✅ Recherche par codePays
//    @GetMapping("/search/code")
//    public List<Pays> searchByCodePays(@RequestParam String code) {
//        return paysService.searchByCodePays(code);
//    }
//
//    // ✅ Récupération d’un pays
//    @GetMapping("/{id}")
//    public ResponseEntity<Pays> getPaysById(@PathVariable Long id) {
//        Optional<Pays> pays = paysService.getPaysById(id);
//        return pays.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
//    }
//
//    // ✅ Ajout / Modification
//    @PostMapping
//    public Pays addPays(@RequestBody Pays pays) {
//        return paysService.addOrUpdatePays(pays);
//    }
//
//    @PutMapping("/{id}")
//    public ResponseEntity<Pays> updatePays(@PathVariable Long id, @RequestBody Pays newPays) {
//        return paysService.getPaysById(id)
//                .map(p -> {
//                    p.setNomPays(newPays.getNomPays());
//                    p.setCodePays(newPays.getCodePays());
//                    p.setNationalite(newPays.getNationalite());
//                    p.setContinent(newPays.getContinent());
//                    p.setZoneImmigration(newPays.getZoneImmigration());
//                    return ResponseEntity.ok(paysService.addOrUpdatePays(p));
//                })
//                .orElse(ResponseEntity.notFound().build());
//    }
//
//    // ✅ Suppression simple
//    @DeleteMapping("/{id}")
//    public ResponseEntity<Void> deletePays(@PathVariable Long id) {
//        paysService.deletePays(id);
//        return ResponseEntity.noContent().build();
//    }
//
//    // ✅ Suppression multiple
//    @PostMapping("/delete-multiple")
//    public ResponseEntity<Void> deleteMultiplePays(@RequestBody List<Long> ids) {
//        paysService.deleteMultiplePays(ids);
//        return ResponseEntity.noContent().build();
//    }
//}
