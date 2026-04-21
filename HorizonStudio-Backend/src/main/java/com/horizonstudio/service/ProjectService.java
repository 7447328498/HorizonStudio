package com.horizonstudio.service;

import com.horizonstudio.dto.ProjectDTO;
import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.Project;
import com.horizonstudio.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final CloudinaryService cloudinaryService;

    public ProjectService(ProjectRepository projectRepository, CloudinaryService cloudinaryService) {
        this.projectRepository = projectRepository;
        this.cloudinaryService = cloudinaryService;
    }

    public List<Project> getAll() {
        return projectRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Project> getByCategory(String category) {
        return projectRepository.findByCategory(category);
    }

    public Project getById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
    }

    public Project create(ProjectDTO dto) {
        Project project = mapToEntity(dto, new Project());
        return projectRepository.save(project);
    }

    public Project update(Long id, ProjectDTO dto) {
        Project existing = getById(id);
        Project updated = mapToEntity(dto, existing);
        return projectRepository.save(updated);
    }

    public void delete(Long id) {
        Project project = getById(id);
        projectRepository.delete(project);
    }

    private Project mapToEntity(ProjectDTO dto, Project project) {
        project.setName(dto.getName());
        project.setClient(dto.getClient());
        project.setCategory(dto.getCategory());
        project.setLocation(dto.getLocation());
        project.setArea(dto.getArea());
        project.setDescription(dto.getDescription());
        project.setStatus(dto.getStatus());
        project.setImageUrl(dto.getImageUrl());
        if (dto.getImages() != null) project.setImages(dto.getImages());
        return project;
    }
}
