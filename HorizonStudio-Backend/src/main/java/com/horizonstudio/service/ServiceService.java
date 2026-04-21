package com.horizonstudio.service;

import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.Service;
import com.horizonstudio.repository.ServiceRepository;

import java.util.List;

@org.springframework.stereotype.Service
public class ServiceService {

    private final ServiceRepository serviceRepository;

    public ServiceService(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    public List<Service> getAll() {
        return serviceRepository.findAllByOrderByDisplayOrderAsc();
    }

    public Service getById(Long id) {
        return serviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Service", id));
    }

    public Service create(Service service) {
        return serviceRepository.save(service);
    }

    public Service update(Long id, Service updated) {
        Service existing = getById(id);
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setIcon(updated.getIcon());
        existing.setDisplayOrder(updated.getDisplayOrder());
        return serviceRepository.save(existing);
    }

    public void delete(Long id) {
        serviceRepository.delete(getById(id));
    }
}
