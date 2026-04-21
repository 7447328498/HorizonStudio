package com.horizonstudio.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Entity
@Table(name = "inquiries")
public class Inquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    @Column(nullable = false)
    private String name;

    @NotBlank(message = "Phone is required")
    @Column(nullable = false)
    private String phone;

    private String email;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String message;

    @Column(nullable = false)
    private Boolean contacted = false;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    public Inquiry() {}

    /** Static builder for fluent construction (replaces Lombok @Builder) */
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String name;
        private String phone;
        private String email;
        private String message;
        private Boolean contacted = false;

        public Builder name(String name) { this.name = name; return this; }
        public Builder phone(String phone) { this.phone = phone; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder message(String message) { this.message = message; return this; }
        public Builder contacted(Boolean contacted) { this.contacted = contacted; return this; }

        public Inquiry build() {
            Inquiry inquiry = new Inquiry();
            inquiry.name = this.name;
            inquiry.phone = this.phone;
            inquiry.email = this.email;
            inquiry.message = this.message;
            inquiry.contacted = this.contacted != null ? this.contacted : false;
            return inquiry;
        }
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (contacted == null) contacted = false;
    }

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
