package com.horizonstudio.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public class ProjectDTO {

    private Long id;

    @NotBlank(message = "Project name is required")
    private String name;

    private String client;

    @NotBlank(message = "Category is required")
    private String category;

    private String location;
    private String area;
    private String description;

    @NotBlank(message = "Status is required")
    private String status;

    private String imageUrl;
    private List<String> images;

    public ProjectDTO() {}

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getClient() { return client; }
    public String getCategory() { return category; }
    public String getLocation() { return location; }
    public String getArea() { return area; }
    public String getDescription() { return description; }
    public String getStatus() { return status; }
    public String getImageUrl() { return imageUrl; }
    public List<String> getImages() { return images; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setClient(String client) { this.client = client; }
    public void setCategory(String category) { this.category = category; }
    public void setLocation(String location) { this.location = location; }
    public void setArea(String area) { this.area = area; }
    public void setDescription(String description) { this.description = description; }
    public void setStatus(String status) { this.status = status; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public void setImages(List<String> images) { this.images = images; }
}
