package com.horizonstudio.model;

import jakarta.persistence.*;

@Entity
@Table(name = "site_config")
public class SiteConfig {

    @Id
    @Column(nullable = false, unique = true)
    private String configKey;

    @Column(columnDefinition = "TEXT")
    private String configValue;

    public SiteConfig() {}

    public SiteConfig(String configKey, String configValue) {
        this.configKey = configKey;
        this.configValue = configValue;
    }

    public String getConfigKey() { return configKey; }
    public void setConfigKey(String configKey) { this.configKey = configKey; }
    public String getConfigValue() { return configValue; }
    public void setConfigValue(String configValue) { this.configValue = configValue; }

    @Override
    public String toString() {
        return "SiteConfig{configKey='" + configKey + "', configValue='" + configValue + "'}";
    }
}
