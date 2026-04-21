package com.horizonstudio.controller;

import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private final ProjectRepository    projectRepository;
    private final InquiryRepository    inquiryRepository;
    private final BlogRepository       blogRepository;
    private final TestimonialRepository testimonialRepository;
    private final ServiceRepository    serviceRepository;
    private final GalleryRepository    galleryRepository;

    public DashboardController(
            ProjectRepository projectRepository,
            InquiryRepository inquiryRepository,
            BlogRepository blogRepository,
            TestimonialRepository testimonialRepository,
            ServiceRepository serviceRepository,
            GalleryRepository galleryRepository) {
        this.projectRepository = projectRepository;
        this.inquiryRepository = inquiryRepository;
        this.blogRepository = blogRepository;
        this.testimonialRepository = testimonialRepository;
        this.serviceRepository = serviceRepository;
        this.galleryRepository = galleryRepository;
    }

    /**
     * GET /api/dashboard/stats  — admin only
     * Returns aggregate counts for the admin dashboard.
     */
    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Long>>> stats() {
        Map<String, Long> stats = Map.of(
                "totalProjects",      projectRepository.count(),
                "ongoingProjects",    (long) projectRepository.findByStatus("Ongoing").size(),
                "completedProjects",  (long) projectRepository.findByStatus("Completed").size(),
                "totalInquiries",     inquiryRepository.count(),
                "newInquiries",       inquiryRepository.countByContacted(false),
                "totalBlogs",         blogRepository.count(),
                "totalTestimonials",  testimonialRepository.count(),
                "totalGalleryItems",  galleryRepository.count()
        );
        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}
