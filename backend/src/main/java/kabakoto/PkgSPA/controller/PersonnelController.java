//package kabakoto.PkgSPA.controller;
//
//import com.fasterxml.jackson.databind.ObjectMapper;
//import kabakoto.PkgSPA.entities.Personnel;
//import kabakoto.PkgSPA.services.FileStorageService;
//import kabakoto.PkgSPA.services.PersonnelService;
//import lombok.RequiredArgsConstructor;
//import org.springframework.format.annotation.DateTimeFormat;
//import org.springframework.web.bind.annotation.*;
//import org.springframework.web.multipart.MultipartFile;
//
//import java.util.Date;
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/personnels")
//@CrossOrigin(origins = {"http://localhost:*", "http://127.0.0.1:*"})
//public class PersonnelController {
//
//    private final PersonnelService service;
//
//    public PersonnelController(PersonnelService service, FileStorageService fileStorageService) {
//        this.service = service;
//        this.fileStorageService = fileStorageService;
//    }
//
//    // CRUD classique
//    @PostMapping
//    public Personnel create(@RequestBody Personnel personnel) {
//        return service.save(personnel);
//    }
//
//    @PutMapping("/{id}")
//    public Personnel update(@PathVariable Long id, @RequestBody Personnel personnel) {
//        return service.update(id, personnel);
//    }
//
//    @DeleteMapping("/{id}")
//    public void delete(@PathVariable Long id) {
//        service.delete(id);
//    }
//
//    @GetMapping("/{id}")
//    public Personnel getById(@PathVariable Long id) {
//        return service.findById(id);
//    }
//
//    @GetMapping
//    public List<Personnel> getAll() {
//        return service.findAll();
//    }
//
//    // 1️⃣ Même service
//    @GetMapping("/service/{serviceId}")
//    public List<Personnel> byService(@PathVariable Long serviceId) {
//        return service.findByService(serviceId);
//    }
//
//    // 2️⃣ Même service parent
//    @GetMapping("/service-parent/{serviceParent}")
//    public List<Personnel> byServiceParent(@PathVariable String serviceParent) {
//        return service.findByServiceParent(serviceParent);
//    }
//
//    // 3️⃣ Même direction
//    @GetMapping("/direction/{directionId}")
//    public List<Personnel> byDirection(@PathVariable Long directionId) {
//        return service.findByDirection(directionId);
//    }
//
//    // 4️⃣ Recherche avancée
//    @GetMapping("/search")
//    public List<Personnel> search(
//            @RequestParam(required = false) Long serviceId,
//            @RequestParam(required = false) Long directionId,
//            @RequestParam(required = false)
//            @DateTimeFormat(pattern = "yyyy-MM") Date dateArrivee,
//            @RequestParam(required = false) Boolean active
//    ) {
//        return service.search(serviceId, directionId, dateArrivee, active);
//    }
//
//    // ######################## 2 ##############
//    private final FileStorageService fileStorageService;
//    @PostMapping(value = "/upload", consumes = "multipart/form-data")
//    public Personnel createWithPhoto(
//            @RequestPart("personnel") String personnelJson,
//            @RequestPart(value = "photo", required = false) MultipartFile photo
//    ) throws Exception {
//
//        ObjectMapper mapper = new ObjectMapper();
//        Personnel personnel = mapper.readValue(personnelJson, Personnel.class);
//
//        if (photo != null && !photo.isEmpty()) {
//            String fileName = fileStorageService.storeFile(photo);
//            personnel.setPhotoPersonnel(fileName);
//        }
//
//        return service.save(personnel);
//    }
//
//
//    //
//    @PutMapping(value = "/upload/{id}", consumes = "multipart/form-data")
//    public Personnel updateWithPhoto(
//            @PathVariable Long id,
//            @RequestPart("personnel") String personnelJson,
//            @RequestPart(value = "photo", required = false) MultipartFile photo
//    ) throws Exception {
//
//        ObjectMapper mapper = new ObjectMapper();
//        Personnel personnel = mapper.readValue(personnelJson, Personnel.class);
//
//        if (photo != null && !photo.isEmpty()) {
//            String fileName = fileStorageService.storeFile(photo);
//            personnel.setPhotoPersonnel(fileName);
//        }
//
//        return service.update(id, personnel);
//    }
//
//}


// ########################### 2 ##################################
package kabakoto.PkgSPA.controller;
import kabakoto.PkgAuth.entity.Service;
import kabakoto.PkgAuth.repository.ServiceRepository;
import kabakoto.PkgSPA.entities.Direction;
import kabakoto.PkgSPA.entities.Personnel;
import kabakoto.PkgSPA.repositories.DirectionRepository;
import kabakoto.PkgSPA.repositories.PersonnelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.Date;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/personnels")
@CrossOrigin(origins = "*")
public class PersonnelController {

    @Autowired
    private PersonnelRepository personnelRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private DirectionRepository directionRepository;

    /* ================= GET ALL ================= */
    @GetMapping
    public List<Personnel> getAll() {
        return personnelRepository.findAll();
    }

    /* ================= GET ONE ================= */
    @GetMapping("/{id}")
    public Personnel getById(@PathVariable Long id) {
        return personnelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Personnel introuvable"));
    }

    /* ================= CREATE ================= */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Personnel create(
            @RequestParam String matriculePersonnel,
            @RequestParam String prenomPersonnel,
            @RequestParam String nomPersonnel,
            @RequestParam(required = false) String adressePersonnel,
            @RequestParam(required = false) String contactPersonnel,
            @RequestParam(required = false) String emailPersonnel,
            @RequestParam Long service_id,
            @RequestParam(required = false) String serviceParent,
            @RequestParam(required = false) String sigleServiceParent,
            @RequestParam Long direction_id,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM") Date dateArrivee,
            @RequestParam boolean active,
            @RequestParam(required = false) MultipartFile photoPersonnel
    ) throws Exception {

        Personnel p = new Personnel();
        p.setMatriculePersonnel(matriculePersonnel);
        p.setPrenomPersonnel(prenomPersonnel);
        p.setNomPersonnel(nomPersonnel);
        p.setAdressePersonnel(adressePersonnel);
        p.setContactPersonnel(contactPersonnel);
        p.setEmailPersonnel(emailPersonnel);
        p.setServiceParent(serviceParent);
        p.setSigleServiceParent(sigleServiceParent);
        p.setDateArrivee(dateArrivee);
        p.setActive(active);

        Service service = serviceRepository.findById(service_id)
                .orElseThrow(() -> new RuntimeException("Service introuvable"));
        p.setService(service);

        Direction direction = directionRepository.findById(direction_id)
                .orElseThrow(() -> new RuntimeException("Direction introuvable"));
        p.setDirection(direction);

        /* ====== UPLOAD IMAGE ====== */
        if (photoPersonnel != null && !photoPersonnel.isEmpty()) {
            String uploadDir = System.getProperty("user.dir") + "/uploads/";
            File dir = new File(uploadDir);
            if (!dir.exists()) dir.mkdirs();

            String fileName = UUID.randomUUID() + "_" + photoPersonnel.getOriginalFilename();
            photoPersonnel.transferTo(new File(uploadDir + fileName));

            p.setPhotoPersonnel(fileName);
        }

        return personnelRepository.save(p);
    }

    /* ================= UPDATE ================= */
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Personnel update(
            @PathVariable Long id,
            @RequestParam String matriculePersonnel,
            @RequestParam String prenomPersonnel,
            @RequestParam String nomPersonnel,
            @RequestParam(required = false) String adressePersonnel,
            @RequestParam(required = false) String contactPersonnel,
            @RequestParam(required = false) String emailPersonnel,
            @RequestParam Long service_id,
            @RequestParam(required = false) String serviceParent,
            @RequestParam(required = false) String sigleServiceParent,
            @RequestParam Long direction_id,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM") Date dateArrivee,
            @RequestParam boolean active,
            @RequestParam(required = false) MultipartFile photoPersonnel
    ) throws Exception {

        Personnel p = personnelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Personnel introuvable"));

        p.setMatriculePersonnel(matriculePersonnel);
        p.setPrenomPersonnel(prenomPersonnel);
        p.setNomPersonnel(nomPersonnel);
        p.setAdressePersonnel(adressePersonnel);
        p.setContactPersonnel(contactPersonnel);
        p.setEmailPersonnel(emailPersonnel);
        p.setServiceParent(serviceParent);
        p.setSigleServiceParent(sigleServiceParent);
        p.setDateArrivee(dateArrivee);
        p.setActive(active);

        p.setService(serviceRepository.findById(service_id).orElseThrow());
        p.setDirection(directionRepository.findById(direction_id).orElseThrow());

        if (photoPersonnel != null && !photoPersonnel.isEmpty()) {
            String uploadDir = System.getProperty("user.dir") + "/uploads/";
            String fileName = UUID.randomUUID() + "_" + photoPersonnel.getOriginalFilename();
            photoPersonnel.transferTo(new File(uploadDir + fileName));
            p.setPhotoPersonnel(fileName);
        }

        return personnelRepository.save(p);
    }

    /* ================= DELETE ================= */
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        personnelRepository.deleteById(id);
    }
}
