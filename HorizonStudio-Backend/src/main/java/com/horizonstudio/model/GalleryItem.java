package com.horizonstudio.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "gallery")
public class GalleryItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String url;

    private String caption;

    private String publicId; // Cloudinary public_id for deletion

    private LocalDateTime createdAt;

    public GalleryItem() {}

    public GalleryItem(String url, String publicId, String caption) {
        this.url = url;
        this.publicId = publicId;
        this.caption = caption;
    }

    /** Static builder for fluent construction (replaces Lombok @Builder) */
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String url;
        private String publicId;
        private String caption;

        public Builder url(String url) { this.url = url; return this; }
        public Builder publicId(String publicId) { this.publicId = publicId; return this; }
        public Builder caption(String caption) { this.caption = caption; return this; }

        public GalleryItem build() {
            GalleryItem item = new GalleryItem();
            item.url = this.url;
            item.publicId = this.publicId;
            item.caption = this.caption;
            return item;
        }
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // Getters
    public Long getId() { return id; }
    public String getUrl() { return url; }
    public String getCaption() { return caption; }
    public String getPublicId() { return publicId; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUrl(String url) { this.url = url; }
    public void setCaption(String caption) { this.caption = caption; }
    public void setPublicId(String publicId) { this.publicId = publicId; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
