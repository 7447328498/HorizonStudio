package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.service.CloudinaryService;
import com.horizonstudio.service.SiteConfigService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/config")
public class SiteConfigController {

    private final SiteConfigService siteConfigService;
    private final CloudinaryService cloudinaryService;

    public SiteConfigController(SiteConfigService siteConfigService, CloudinaryService cloudinaryService) {
        this.siteConfigService = siteConfigService;
        this.cloudinaryService = cloudinaryService;
    }

    /** GET /api/config  — public: returns all key-value config (hero, about, contact) */
    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, String>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(siteConfigService.getAllConfig()));
    }

    /** GET /api/config/{key}  — public */
    @GetMapping("/{key}")
    public ResponseEntity<ApiResponse<String>> getByKey(@PathVariable String key) {
        return ResponseEntity.ok(ApiResponse.success(siteConfigService.getValue(key)));
    }

    /** PUT /api/config  — admin only: save multiple keys at once */
    @PutMapping
    public ResponseEntity<ApiResponse<Void>> saveAll(@RequestBody Map<String, String> config) {
        siteConfigService.saveAll(config);
        return ResponseEntity.ok(ApiResponse.success("Config updated", null));
    }

    /** PUT /api/config/{key}  — admin only: save single key */
    @PutMapping("/{key}")
    public ResponseEntity<ApiResponse<Void>> saveOne(
            @PathVariable String key,
            @RequestBody Map<String, String> body) {
        siteConfigService.setValue(key, body.get("value"));
        return ResponseEntity.ok(ApiResponse.success("Config updated", null));
    }

    /** POST /api/config/upload-home-video — admin: Cloudinary video upload; returns URL for {@code homeVideo.url}. */
    @PostMapping(value = "/upload-home-video", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadHomeVideo(
            @RequestParam("file") MultipartFile file) throws IOException {
        Map<String, String> result = cloudinaryService.uploadVideo(file, "home-video");
        return ResponseEntity.ok(ApiResponse.success("Video uploaded", result));
    }
}
