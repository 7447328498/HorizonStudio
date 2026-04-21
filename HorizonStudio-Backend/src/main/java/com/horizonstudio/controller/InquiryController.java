package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.dto.InquiryDTO;
import com.horizonstudio.model.Inquiry;
import com.horizonstudio.service.InquiryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/inquiries")
public class InquiryController {

    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    /**
     * POST /api/inquiries  — PUBLIC
     * Called from the contact form on the website.
     * Triggers email notification to admin.
     */
    @PostMapping
    public ResponseEntity<ApiResponse<Inquiry>> submit(
            @Valid @RequestBody InquiryDTO dto) {
        Inquiry saved = inquiryService.submit(dto);
        return ResponseEntity.status(201)
                .body(ApiResponse.success("Inquiry submitted successfully", saved));
    }

    /** GET /api/inquiries  — admin only */
    @GetMapping
    public ResponseEntity<ApiResponse<List<Inquiry>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(inquiryService.getAll()));
    }

    /** GET /api/inquiries/{id}  — admin only */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Inquiry>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(inquiryService.getById(id)));
    }

    /**
     * PATCH /api/inquiries/{id}/mark-contacted  — admin only
     * Marks an inquiry as contacted.
     */
    @PatchMapping("/{id}/mark-contacted")
    public ResponseEntity<ApiResponse<Inquiry>> markContacted(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(
                "Marked as contacted", inquiryService.markContacted(id)));
    }

    /** DELETE /api/inquiries/{id}  — admin only */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        inquiryService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Inquiry deleted", null));
    }

    /** GET /api/inquiries/stats  — admin only */
    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Long>>> stats() {
        return ResponseEntity.ok(ApiResponse.success(inquiryService.getStats()));
    }
}
