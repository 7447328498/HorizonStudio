package com.horizonstudio.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
public class CloudinaryService {

    private static final Logger log = LoggerFactory.getLogger(CloudinaryService.class);

    private final Cloudinary cloudinary;

    public CloudinaryService(
            @Value("${cloudinary.cloud-name}") String cloudName,
            @Value("${cloudinary.api-key}")    String apiKey,
            @Value("${cloudinary.api-secret}") String apiSecret) {

        this.cloudinary = new Cloudinary(ObjectUtils.asMap(
                "cloud_name", cloudName,
                "api_key",    apiKey,
                "api_secret", apiSecret
        ));
    }

    /**
     * Uploads a file to Cloudinary under the horizonstudio folder.
     * Returns a map with "url" and "public_id".
     */
    @SuppressWarnings("unchecked")
    public Map<String, String> upload(MultipartFile file, String folder) throws IOException {
        Map<String, Object> result = cloudinary.uploader().upload(
                file.getBytes(),
                ObjectUtils.asMap(
                        "folder",         "horizonstudio/" + folder,
                        "resource_type",  "auto",
                        "transformation", "q_auto,f_auto"
                )
        );

        return Map.of(
                "url",       result.get("secure_url").toString(),
                "public_id", result.get("public_id").toString()
        );
    }

    /**
     * Uploads a video to Cloudinary (explicit {@code resource_type=video}; no image transforms).
     */
    @SuppressWarnings("unchecked")
    public Map<String, String> uploadVideo(MultipartFile file, String folder) throws IOException {
        Map<String, Object> result = cloudinary.uploader().upload(
                file.getBytes(),
                ObjectUtils.asMap(
                        "folder",        "horizonstudio/" + folder,
                        "resource_type", "video"
                )
        );

        return Map.of(
                "url",       result.get("secure_url").toString(),
                "public_id", result.get("public_id").toString()
        );
    }

    /**
     * Deletes an image from Cloudinary by its public_id.
     */
    public void delete(String publicId) {
        try {
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
            log.info("Deleted Cloudinary asset: {}", publicId);
        } catch (IOException e) {
            log.error("Failed to delete Cloudinary asset {}: {}", publicId, e.getMessage());
        }
    }
}
