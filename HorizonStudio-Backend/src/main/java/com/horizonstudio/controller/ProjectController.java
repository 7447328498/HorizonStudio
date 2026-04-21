package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.dto.ProjectDTO;
import com.horizonstudio.model.Project;
import com.horizonstudio.service.CloudinaryService;
import com.horizonstudio.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/projects")
public class ProjectController {

    private final ProjectService projectService;
    private final CloudinaryService cloudinaryService;

    public ProjectController(ProjectService projectService, CloudinaryService cloudinaryService) {
        this.projectService = projectService;
        this.cloudinaryService = cloudinaryService;
    }

    /** GET /api/projects  — public */
    @GetMapping
    public ResponseEntity<ApiResponse<List<Project>>> getAll(
            @RequestParam(required = false) String category) {
        List<Project> projects = (category != null)
                ? projectService.getByCategory(category)
                : projectService.getAll();
        return ResponseEntity.ok(ApiResponse.success(projects));
    }

    /** GET /api/projects/{id}  — public */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Project>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(projectService.getById(id)));
    }

    /** POST /api/projects  — admin only */
    @PostMapping
    public ResponseEntity<ApiResponse<Project>> create(
            @Valid @RequestBody ProjectDTO dto) {
        Project created = projectService.create(dto);
        return ResponseEntity.status(201).body(ApiResponse.success("Project created", created));
    }

    /** PUT /api/projects/{id}  — admin only */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Project>> update(
            @PathVariable Long id,
            @Valid @RequestBody ProjectDTO dto) {
        return ResponseEntity.ok(ApiResponse.success("Project updated", projectService.update(id, dto)));
    }

    /** DELETE /api/projects/{id}  — admin only */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        projectService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Project deleted", null));
    }

    /**
     * POST /api/projects/{id}/upload-image  — admin only
     * Uploads an image to Cloudinary and adds URL to project's image list.
     */
    @PostMapping("/{id}/upload-image")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) throws IOException {

        Map<String, String> result = cloudinaryService.upload(file, "projects");
        Project project = projectService.getById(id);
        project.getImages().add(result.get("url"));
        if (project.getImageUrl() == null) project.setImageUrl(result.get("url"));

        ProjectDTO dto = new ProjectDTO();
        dto.setName(project.getName()); dto.setClient(project.getClient());
        dto.setCategory(project.getCategory()); dto.setStatus(project.getStatus());
        dto.setLocation(project.getLocation()); dto.setArea(project.getArea());
        dto.setDescription(project.getDescription());
        dto.setImageUrl(project.getImageUrl()); dto.setImages(project.getImages());
        projectService.update(id, dto);

        return ResponseEntity.ok(ApiResponse.success("Image uploaded", result));
    }
}
