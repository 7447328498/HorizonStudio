package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.model.Service;
import com.horizonstudio.service.ServiceService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/services")
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Service>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(serviceService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Service>> create(@Valid @RequestBody Service service) {
        return ResponseEntity.status(201).body(ApiResponse.success(serviceService.create(service)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Service>> update(
            @PathVariable Long id, @Valid @RequestBody Service service) {
        return ResponseEntity.ok(ApiResponse.success(serviceService.update(id, service)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        serviceService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Service deleted", null));
    }
}
