package com.horizonstudio.service;

import com.horizonstudio.model.SiteConfig;
import com.horizonstudio.repository.SiteConfigRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class SiteConfigService {

    private final SiteConfigRepository siteConfigRepository;

    public SiteConfigService(SiteConfigRepository siteConfigRepository) {
        this.siteConfigRepository = siteConfigRepository;
    }

    public Map<String, String> getAllConfig() {
        List<SiteConfig> all = siteConfigRepository.findAll();
        Map<String, String> map = new java.util.LinkedHashMap<>();
        all.forEach(c -> map.put(c.getConfigKey(), c.getConfigValue()));
        return map;
    }

    public String getValue(String key) {
        return siteConfigRepository.findByConfigKey(key)
                .map(SiteConfig::getConfigValue)
                .orElse(null);
    }

    public void setValue(String key, String value) {
        SiteConfig config = siteConfigRepository.findByConfigKey(key)
                .orElse(new SiteConfig(key, value));
        config.setConfigValue(value);
        siteConfigRepository.save(config);
    }

    public void saveAll(Map<String, String> configMap) {
        configMap.forEach(this::setValue);
    }
}
