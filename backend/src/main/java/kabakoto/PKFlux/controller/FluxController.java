package kabakoto.PKFlux.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import kabakoto.PKFlux.dto.AdminListFluxDTO;
import kabakoto.PKFlux.dto.BulkDeleteRequest;
import kabakoto.PKFlux.dto.FluxAdminStatsResponse;
//import kabakoto.PKFlux.dto.FluxAdminUpdateRequest;
import kabakoto.PKFlux.dto.FluxRequestDto;
import kabakoto.PKFlux.entities.Flux;
import kabakoto.PKFlux.entities.Vol;
import kabakoto.PKFlux.repositories.FluxRepository;
import kabakoto.PKFlux.services.*;
import kabakoto.PkgAuth.config.JwtUtil;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.repository.UserRepository;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flux")
@CrossOrigin(origins = {"http://localhost:*", "http://127.0.0.1:*"})
@PreAuthorize("hasAnyAuthority('ADMIN','USER','SP_CSA','SUPERVISEUR','FICHIER')")
public class FluxController {

    private final FluxService fluxService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    private final UserRepository userRepository;
    private final FluxRepository fluxRepository;
    private final FluxAdminService fluxAdminService;
    private final FluxAdminStatsService fluxAdminStatsService;
    private final FluxAdminBulkService fluxAdminBulkService;


    public FluxController(FluxService fluxService, AuthenticationManager authenticationManager, JwtUtil jwtUtil, UserRepository userRepository, FluxRepository fluxRepository, FluxAdminService fluxAdminService, FluxAdminStatsService fluxAdminStatsService, FluxAdminBulkService fluxAdminBulkService, FluxExportService exportService) {
        this.fluxService = fluxService;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
        this.fluxRepository = fluxRepository;
        this.fluxAdminService = fluxAdminService;
        this.fluxAdminStatsService = fluxAdminStatsService;
        this.fluxAdminBulkService = fluxAdminBulkService;
        this.exportService = exportService;
    }

    // ALL LIST FLUX
    @GetMapping("/all")
    public List<Flux> getAllDataFlux() {
        return fluxService.getAllDataFluxSorted();
    }

    @PostMapping
    public Flux create(@RequestBody FluxRequestDto dto,
                       HttpServletRequest request) {
        return fluxService.createAuditFlux(dto, request);
    }

    @GetMapping
    public List<Flux> findAll(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow();
        return fluxService.findAllByUser(user.getId());
    }

    @PutMapping("/{id}")
    public Flux update(@PathVariable Long id,
                       @RequestBody FluxRequestDto dto,
                       HttpServletRequest request) {

        return fluxService.updateAuditFlux(id, dto, request);
    }

    private final FluxExportService exportService;
    @GetMapping("/export/csv")
    public ResponseEntity<byte[]> csv() {
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=flux.csv")
                .body(exportService.exportCsv());
    }


    @GetMapping("/export/excel")
    public ResponseEntity<byte[]> excel() throws Exception {
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=flux.xlsx")
                .body(exportService.exportExcel());
    }


    @GetMapping("/export/pdf")
    public ResponseEntity<byte[]> pdf() throws Exception {
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=flux.pdf")
                .body(exportService.exportPdf());
    }

    @GetMapping("/admin")
    public List<AdminListFluxDTO> getAllFlux() {
        return fluxService.getAllFluxForView();
    }


    @GetMapping("/superviseur")
    @PreAuthorize("hasAuthority('SUPERVISEUR')")
    public List<Flux> getFlux(Authentication authentication) {
        return fluxService.getFluxForConnectedUser(authentication);
    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id,
                       @RequestParam Long userId) {
        fluxService.deleteAuditFlux(id, userId);
    }

    //
    @PostMapping("/delete-multiple")
    public void deleteMultiple(@RequestBody List<Long> ids,
                               @AuthenticationPrincipal UserDetails userDetails) {

        User user = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        fluxService.deleteMultiple(ids, user.getId());
    }

}
//
