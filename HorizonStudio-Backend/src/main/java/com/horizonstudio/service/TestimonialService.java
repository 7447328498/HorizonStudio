package com.horizonstudio.service;

import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.Testimonial;
import com.horizonstudio.repository.TestimonialRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TestimonialService {

    private final TestimonialRepository testimonialRepository;

    public TestimonialService(TestimonialRepository testimonialRepository) {
        this.testimonialRepository = testimonialRepository;
    }

    public List<Testimonial> getAll() {
        return testimonialRepository.findAllByOrderByCreatedAtDesc();
    }

    public Testimonial getById(Long id) {
        return testimonialRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Testimonial", id));
    }

    public Testimonial create(Testimonial testimonial) {
        return testimonialRepository.save(testimonial);
    }

    public Testimonial update(Long id, Testimonial updated) {
        Testimonial existing = getById(id);
        existing.setName(updated.getName());
        existing.setCompany(updated.getCompany());
        existing.setRating(updated.getRating());
        existing.setText(updated.getText());
        return testimonialRepository.save(existing);
    }

    public void delete(Long id) {
        testimonialRepository.delete(getById(id));
    }
}
