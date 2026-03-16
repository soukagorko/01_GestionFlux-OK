package kabakoto.PKFlux.services;

import jakarta.servlet.http.HttpServletRequest;
import kabakoto.PKFlux.dto.AdminListFluxDTO;
import kabakoto.PKFlux.dto.FluxRequestDto;
import kabakoto.PKFlux.entities.Flux;
import kabakoto.PKFlux.entities.Vol;
import kabakoto.PKFlux.repositories.FluxRepository;
import kabakoto.PKFlux.repositories.VolRepository;
import kabakoto.PkgAuth.config.JwtUtil;
import kabakoto.PkgAuth.entity.Role;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.repository.UserRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class FluxService {
    private final FluxRepository fluxRepository;
    private final UserRepository userRepository;
    private final VolRepository volRepository;
    private final AuditFluxService auditFluxService;
    private final JwtUtil jwtUtil;

    public FluxService(FluxRepository fluxRepository, UserRepository userRepository, VolRepository volRepository, AuditFluxService auditFluxService, JwtUtil jwtUtil) {
        this.fluxRepository = fluxRepository;
        this.userRepository = userRepository;
        this.volRepository = volRepository;
        this.auditFluxService = auditFluxService;
        this.jwtUtil = jwtUtil;
    }

    // ALL LIST FLUX
    public List<Flux> getAllDataFluxSorted() {
        return fluxRepository.findAllOrderByDateFluxDescWithDetails();
    }

    public List<Flux> getAllFlux() {
        return fluxRepository.findAll();
    }

    public List<AdminListFluxDTO> getAllFluxForView() {

        return fluxRepository
                .findAllOrderByDateFluxDescWithDetails()
                .stream()
                .map(this::toDto)
                .toList();
    }

//    private AdminListFluxDTO toDto(Flux f) {
//        AdminListFluxDTO dto = new AdminListFluxDTO();
//        // DATE
//        dto.setDateFlux(f.getDateFlux());
//        // VOL
//        dto.setCodeVol(f.getVol().getCodeVol());
//
//        // COMPAGNIE
//        dto.setNomCompagnie(
//                f.getVol().getCompagnie().getNomCompagnie()
//        );
//
//        // FLUX
//        dto.setZone(f.getZone());
//        dto.setNbrePaxSn(f.getNbrePaxSn());
//        dto.setNbrePaxAutre(f.getNbrePaxAutre());
//        dto.setPeriode(f.getPeriode());
//
//        // UTILISATEUR
//        dto.setPrenomUtilisateur(f.getUser().getPrenom());
//        dto.setNomUtilisateur(f.getUser().getNom());
//
//        // SERVICE
//        dto.setNomService(f.getUser().getService().getNomService());
//        dto.setSigleService(f.getUser().getService().getSigleService());
//
//        return dto;
//    }

    private AdminListFluxDTO toDto(Flux flux) {

        AdminListFluxDTO dto = new AdminListFluxDTO();

        dto.setDateFlux(flux.getDateFlux());
        dto.setCodeVol(flux.getVol().getCodeVol());
        dto.setNomCompagnie(flux.getVol().getCompagnie().getNomCompagnie());
        dto.setZone(flux.getZone());
        dto.setPeriode(flux.getPeriode());
        dto.setNbrePaxSn(flux.getNbrePaxSn());
        dto.setNbrePaxAutre(flux.getNbrePaxAutre());

        dto.setPrenomUtilisateur(flux.getUser().getPrenom());
        dto.setNomUtilisateur(flux.getUser().getNom());
        dto.setSigleService(flux.getUser().getService().getSigleService());

        // AJOUT IMPORTANT
        dto.setCreatedAt(flux.getCreatedAt());

        return dto;
    }


    // 🔐 Récupération utilisateur depuis le token
    private User getUserFromRequest(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Token manquant ou invalide");
        }
        String token = authHeader.substring(7);
        String username = jwtUtil.extractUsername(token);
        return userRepository
                .findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
    }

    public Flux createAuditFlux(FluxRequestDto dto,
                                HttpServletRequest request) {
        User user = getUserFromRequest(request);
        Vol vol = volRepository.findByCodeVol(dto.getCodeVol())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Vol introuvable : " + dto.getCodeVol()
                        )
                );
        Flux flux = new Flux();
        flux.setDateFlux(dto.getDateFlux());
        flux.setZone(dto.getZone());
        flux.setPeriode(dto.getPeriode());
        flux.setNbrePaxSn(dto.getNbrePaxSn());
        flux.setNbrePaxAutre(dto.getNbrePaxAutre());
        flux.setVol(vol);
        flux.setUser(user);
        Flux saved = fluxRepository.save(flux);
        auditFluxService.logSimple("CREATE", saved, user);
        return saved;
    }

    // ############### EDIT FLUX #####
    public Flux updateAuditFlux(Long id,
                                FluxRequestDto dto,
                                HttpServletRequest request) {

        // 🔐 utilisateur connecté
        User user = getUserFromRequest(request);

        // 🔎 flux existant
        Flux flux = fluxRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Flux introuvable : " + id)
                );

        // 🔎 vol via codeVol (exactement comme CREATE)
        Vol vol = volRepository.findByCodeVol(dto.getCodeVol())
                .orElseThrow(() ->
                        new RuntimeException("Vol introuvable : " + dto.getCodeVol())
                );

        // ✏️ mise à jour champs
        flux.setDateFlux(dto.getDateFlux());
        flux.setZone(dto.getZone());
        flux.setPeriode(dto.getPeriode());
        flux.setNbrePaxSn(dto.getNbrePaxSn());
        flux.setNbrePaxAutre(dto.getNbrePaxAutre());
        flux.setVol(vol);                 // 🔥 TRÈS IMPORTANT
        Flux updated = fluxRepository.save(flux);
        auditFluxService.logSimple("UPDATE", updated, user);
        return updated;
    }

    //
    public List<Flux> findAllByUser(Long userId) {
        return fluxRepository.findByUserIdOrderByDateFluxDescWithDetails(userId);
    }

    //
    public Flux update(Long id, Flux flux, Long userId) {
        Flux existing = fluxRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flux introuvable"));
        if (!existing.getUser().getId().equals(userId)) {
            throw new RuntimeException("Modification non autorisée");
        }
        verifierModificationAutorisee(existing);
        existing.setDateFlux(flux.getDateFlux());
        existing.setVol(flux.getVol());
        existing.setZone(flux.getZone());
        existing.setPeriode(flux.getPeriode());
        existing.setNbrePaxSn(flux.getNbrePaxSn());
        existing.setNbrePaxAutre(flux.getNbrePaxAutre());
        return fluxRepository.save(existing);
    }
    //

    public List<Flux> getFluxForConnectedUser(Authentication auth) {
        User user = userRepository
                .findByUsername(auth.getName())
                .orElseThrow();
        String role = user.getRole();
        // 🔥 ADMIN : tous les flux
        if ("ADMIN".equals(role)) {
            return fluxRepository.findAllOrderByDateDesc();
        }
        // 🔥 SUPERVISEUR : flux de son service
        if ("SUPERVISEUR".equals(role)) {
            Long serviceId = user.getService().getId();
            return fluxRepository.findByServiceIdOrderByDateDesc(serviceId);
        }
        // (OPTIONNEL) USER : uniquement ses flux
        return fluxRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    public void deleteAuditFlux(Long id, Long userId) {
        Flux flux = fluxRepository.findById(id).orElseThrow();
        User user = userRepository.findById(userId).orElseThrow();
        auditFluxService.logSimple("DELETE", flux, user);
        fluxRepository.delete(flux);
    }

    //
    public void deleteMultiple(List<Long> ids, Long userId) {
        List<Flux> fluxList = fluxRepository.findAllById(ids);
        for (Flux flux : fluxList) {
            if (!flux.getUser().getId().equals(userId)) {
                throw new RuntimeException("Suppression non autorisée");
            }
            verifierModificationAutorisee(flux);
        }
        fluxRepository.deleteAll(fluxList);
    }


    private void verifierModificationAutorisee(Flux flux) {
        LocalDateTime createdAt = flux.getCreatedAt();
        LocalDateTime now = LocalDateTime.now();
        Duration diff = Duration.between(createdAt, now);
        if (diff.toMinutes() > 30) {
            throw new RuntimeException(
                    "Modification ou suppression impossible après 30 minutes");
        }
    }

    //
    private void verifierModificationAdmin(Flux flux) {
        LocalDateTime createdAt = flux.getCreatedAt();
        LocalDateTime now = LocalDateTime.now();
        Duration diff = Duration.between(createdAt, now);
        if (diff.toMinutes() > 60) {
            throw new RuntimeException(
                    "Modification impossible après 60 minutes");
        }
    }


}

