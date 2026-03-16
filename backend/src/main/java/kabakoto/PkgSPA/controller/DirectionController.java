package kabakoto.PkgSPA.controller;

import kabakoto.PkgSPA.entities.Direction;
import kabakoto.PkgSPA.services.DirectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/directions")
//@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:*", "http://127.0.0.1:*"})
public class DirectionController {

    private final DirectionService service;

    public DirectionController(DirectionService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Direction> create(@RequestBody Direction direction) {
        return ResponseEntity.ok(service.save(direction));
    }

    @GetMapping
    public ResponseEntity<List<Direction>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Direction> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Direction> update(
            @PathVariable Long id,
            @RequestBody Direction direction) {
        return ResponseEntity.ok(service.update(id, direction));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}

