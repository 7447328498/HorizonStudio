package com.horizonstudio.service;

import com.horizonstudio.dto.InquiryDTO;
import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.Inquiry;
import com.horizonstudio.repository.InquiryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;
    private final EmailService emailService;

    public InquiryService(InquiryRepository inquiryRepository, EmailService emailService) {
        this.inquiryRepository = inquiryRepository;
        this.emailService = emailService;
    }

    public List<Inquiry> getAll() {
        return inquiryRepository.findAllByOrderByCreatedAtDesc();
    }

    public Inquiry getById(Long id) {
        return inquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inquiry", id));
    }

    public Inquiry submit(InquiryDTO dto) {
        Inquiry inquiry = Inquiry.builder()
                .name(dto.getName())
                .phone(dto.getPhone())
                .email(dto.getEmail())
                .message(dto.getMessage())
                .contacted(false)
                .build();

        Inquiry saved = inquiryRepository.save(inquiry);

        // Send email notifications asynchronously
        emailService.sendNewInquiryNotification(saved);
        emailService.sendClientConfirmation(saved);

        return saved;
    }

    public Inquiry markContacted(Long id) {
        Inquiry inquiry = getById(id);
        inquiry.setContacted(true);
        return inquiryRepository.save(inquiry);
    }

    public void delete(Long id) {
        Inquiry inquiry = getById(id);
        inquiryRepository.delete(inquiry);
    }

    public Map<String, Long> getStats() {
        long total    = inquiryRepository.count();
        long newCount = inquiryRepository.countByContacted(false);
        long contacted = inquiryRepository.countByContacted(true);
        return Map.of("total", total, "new", newCount, "contacted", contacted);
    }
}
