package kabakoto.PkgAuth.service;

import kabakoto.PkgAuth.entity.Service;
import kabakoto.PkgAuth.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;


import java.util.List;
import java.util.Optional;

@org.springframework.stereotype.Service
public class ServiceService {

    @Autowired
    private ServiceRepository serviceRepository;

    public Service createService(Service service) {
        return serviceRepository.save(service);
    }

    public List<Service> getAllServices() {
        return serviceRepository.findAll();
    }

    public Service getServiceById(Long id) {
        Optional<Service> service = serviceRepository.findById(id);
        return service.orElse(null);
    }

    public void updateService(Long id, Service service) {
        if (serviceRepository.existsById(id)) {
            service.setId(id);
            serviceRepository.save(service);
        } else {
            throw new RuntimeException("Rôle non trouvé");
        }
    }

    public void deleteService(Long id) {
        if (serviceRepository.existsById(id)) {
            serviceRepository.deleteById(id);
        } else {
            throw new RuntimeException("Rôle non trouvé");
        }
    }


}

