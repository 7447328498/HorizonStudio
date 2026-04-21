package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.model.GalleryItem;
import com.horizonstudio.service.GalleryService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/gallery")
public class GalleryController {

    private final GalleryService galleryService;

    public GalleryController(GalleryService galleryService) {
        this.galleryService = galleryService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<GalleryItem>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(galleryService.getAll()));
    }

    /** Upload image file → Cloudinary */
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<GalleryItem>> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "caption", required = false) String caption) throws IOException {
        return ResponseEntity.status(201)
                .body(ApiResponse.success(galleryService.uploadAndSave(file, caption)));
    }

    /** Save gallery item by URL (no file upload) */
    @PostMapping
    public ResponseEntity<ApiResponse<GalleryItem>> saveByUrl(
            @RequestBody Map<String, String> body) {
        return ResponseEntity.status(201).body(ApiResponse.success(
                galleryService.saveByUrl(body.get("url"), body.get("caption"))));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ApiResponse<GalleryItem>> updateCaption(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.success(
                galleryService.update(id, body.get("caption"))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        galleryService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Image deleted", null));
    }
}
