package kabakoto.PkgAuth.controller;

import kabakoto.PkgAuth.entity.Service;
import kabakoto.PkgAuth.service.ServiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = {"http://localhost:*", "http://127.0.0.1:*"})
@Controller
public class ServiceController {

    @Autowired
    private ServiceService serviceService;

    @PostMapping
    public ResponseEntity<String> createService(@RequestBody Service service) {
        try {
            serviceService.createService(service);
            return new ResponseEntity<>("Service ajouté avec succès!", HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Erreur lors de l'ajout du rôle", HttpStatus.BAD_REQUEST);
        }
    }

    // Récupérer tous les rôles
    @GetMapping
    public List<Service> getAllServices() {
        return serviceService.getAllServices();
    }

    // Récupérer un rôle par ID
    @GetMapping("/{id}")
    public ResponseEntity<Service> getServiceById(@PathVariable Long id) {
        Service service = serviceService.getServiceById(id);
        if (service != null) {
            return new ResponseEntity<>(service, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Mettre à jour un rôle
    @PutMapping("/{id}")
    public ResponseEntity<String> updateService(@PathVariable Long id, @RequestBody Service service) {
        try {
            serviceService.updateService(id, service);
            return new ResponseEntity<>("Service mis à jour avec succès!", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Erreur lors de la mise à jour du rôle", HttpStatus.BAD_REQUEST);
        }
    }

    // Supprimer un rôle
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteService(@PathVariable Long id) {
        try {
            serviceService.deleteService(id);
            return new ResponseEntity<>("Service supprimé avec succès!", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Erreur lors de la suppression du rôle", HttpStatus.BAD_REQUEST);
        }
    }

}

