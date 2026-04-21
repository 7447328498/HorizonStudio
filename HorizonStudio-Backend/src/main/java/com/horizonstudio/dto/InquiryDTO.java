package com.horizonstudio.dto;

import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class InquiryDTO {

    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Phone is required")
    private String phone;

    private String email;

    @NotBlank(message = "Message is required")
    private String message;

    private Boolean contacted;
    private LocalDateTime createdAt;

    public InquiryDTO() {}

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public String getMessage() { return message; }
    public Boolean getContacted() { return contacted; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setPhone(String phone) { this.phone = phone; }
    public void setEmail(String email) { this.email = email; }
    public void setMessage(String message) { this.message = message; }
    public void setContacted(Boolean contacted) { this.contacted = contacted; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
