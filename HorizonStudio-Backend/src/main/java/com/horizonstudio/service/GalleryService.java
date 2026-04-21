package com.horizonstudio.service;

import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.GalleryItem;
import com.horizonstudio.repository.GalleryRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@Service
public class GalleryService {

    private final GalleryRepository galleryRepository;
    private final CloudinaryService cloudinaryService;

    public GalleryService(GalleryRepository galleryRepository, CloudinaryService cloudinaryService) {
        this.galleryRepository = galleryRepository;
        this.cloudinaryService = cloudinaryService;
    }

    public List<GalleryItem> getAll() {
        return galleryRepository.findAllByOrderByCreatedAtDesc();
    }

    public GalleryItem uploadAndSave(MultipartFile file, String caption) throws IOException {
        Map<String, String> result = cloudinaryService.upload(file, "gallery");
        GalleryItem item = GalleryItem.builder()
                .url(result.get("url"))
                .publicId(result.get("public_id"))
                .caption(caption)
                .build();
        return galleryRepository.save(item);
    }

    public GalleryItem saveByUrl(String url, String caption) {
        GalleryItem item = GalleryItem.builder().url(url).caption(caption).build();
        return galleryRepository.save(item);
    }

    public GalleryItem update(Long id, String caption) {
        GalleryItem item = galleryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Gallery item", id));
        item.setCaption(caption);
        return galleryRepository.save(item);
    }

    public void delete(Long id) {
        GalleryItem item = galleryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Gallery item", id));
        if (item.getPublicId() != null) {
            cloudinaryService.delete(item.getPublicId());
        }
        galleryRepository.delete(item);
    }
}
