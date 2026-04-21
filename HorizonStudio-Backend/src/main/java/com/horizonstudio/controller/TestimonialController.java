package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.model.Testimonial;
import com.horizonstudio.service.TestimonialService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/testimonials")
public class TestimonialController {

    private final TestimonialService testimonialService;

    public TestimonialController(TestimonialService testimonialService) {
        this.testimonialService = testimonialService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Testimonial>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(testimonialService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Testimonial>> create(@Valid @RequestBody Testimonial testimonial) {
        return ResponseEntity.status(201).body(ApiResponse.success(testimonialService.create(testimonial)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Testimonial>> update(
            @PathVariable Long id, @Valid @RequestBody Testimonial testimonial) {
        return ResponseEntity.ok(ApiResponse.success(testimonialService.update(id, testimonial)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        testimonialService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Testimonial deleted", null));
    }
}
