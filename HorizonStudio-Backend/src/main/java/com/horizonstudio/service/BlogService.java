package com.horizonstudio.service;

import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.Blog;
import com.horizonstudio.repository.BlogRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BlogService {

    private final BlogRepository blogRepository;

    public BlogService(BlogRepository blogRepository) {
        this.blogRepository = blogRepository;
    }

    public List<Blog> getAll() {
        return blogRepository.findAllByOrderByDateDesc();
    }

    public Blog getById(Long id) {
        return blogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog", id));
    }

    public Blog create(Blog blog) {
        if (blog.getDate() == null) blog.setDate(LocalDate.now());
        return blogRepository.save(blog);
    }

    public Blog update(Long id, Blog updated) {
        Blog existing = getById(id);
        existing.setTitle(updated.getTitle());
        existing.setContent(updated.getContent());
        existing.setImage(updated.getImage());
        existing.setTags(updated.getTags());
        existing.setDate(updated.getDate());
        return blogRepository.save(existing);
    }

    public void delete(Long id) {
        blogRepository.delete(getById(id));
    }
}
