package kabakoto.PkgAuth.service;

import kabakoto.PkgAuth.entity.Role;
import kabakoto.PkgAuth.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoleService {

    @Autowired
    private RoleRepository roleRepository;

    public Role createRole(Role role) {
        return roleRepository.save(role);
    }

    public List<Role> getAllRoles() {
        return roleRepository.findAll();
    }

    public Role getRoleById(Long id) {
        Optional<Role> role = roleRepository.findById(id);
        return role.orElse(null);
    }

    public void updateRole(Long id, Role role) {
        if (roleRepository.existsById(id)) {
            role.setId(id);
            roleRepository.save(role);
        } else {
            throw new RuntimeException("Rôle non trouvé");
        }
    }

    public void deleteRole(Long id) {
        if (roleRepository.existsById(id)) {
            roleRepository.deleteById(id);
        } else {
            throw new RuntimeException("Rôle non trouvé");
        }
    }

}

