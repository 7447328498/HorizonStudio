package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.model.Blog;
import com.horizonstudio.service.BlogService;
import com.horizonstudio.service.CloudinaryService;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/blogs")
public class BlogController {

    private final BlogService blogService;
    private final CloudinaryService cloudinaryService;

    public BlogController(BlogService blogService, CloudinaryService cloudinaryService) {
        this.blogService = blogService;
        this.cloudinaryService = cloudinaryService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Blog>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(blogService.getAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Blog>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(blogService.getById(id)));
    }

    /** Upload featured image to Cloudinary (admin). */
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadFeaturedImage(
            @RequestParam("file") MultipartFile file) throws IOException {
        Map<String, String> result = cloudinaryService.upload(file, "blogs");
        return ResponseEntity.ok(ApiResponse.success("Image uploaded", result));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Blog>> create(@Valid @RequestBody Blog blog) {
        return ResponseEntity.status(201).body(ApiResponse.success(blogService.create(blog)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Blog>> update(
            @PathVariable Long id, @Valid @RequestBody Blog blog) {
        return ResponseEntity.ok(ApiResponse.success(blogService.update(id, blog)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        blogService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Blog deleted", null));
    }
}
