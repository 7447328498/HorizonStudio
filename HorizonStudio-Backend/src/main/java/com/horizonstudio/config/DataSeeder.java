package com.horizonstudio.config;

import com.horizonstudio.model.AdminUser;
import com.horizonstudio.model.SiteConfig;
import com.horizonstudio.repository.AdminUserRepository;
import com.horizonstudio.repository.SiteConfigRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;


import java.util.Map;

/**
 * Seeds default site configuration values into the database
 * if they don't already exist (first-run only).
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final SiteConfigRepository siteConfigRepository;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.username}")
    private String adminUsername;

    @Value("${app.admin.password}")
    private String adminPassword;

    public DataSeeder(SiteConfigRepository siteConfigRepository,
                      AdminUserRepository adminUserRepository,
                      PasswordEncoder passwordEncoder) {
        this.siteConfigRepository = siteConfigRepository;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Keys use the same dotted names as {@code AdminHero} / {@code AdminAbout} / {@code AdminContact}
     * and {@code App.jsx} so seeded rows hydrate the public site correctly.
     */
    private static final Map<String, String> DEFAULTS = Map.ofEntries(
        Map.entry("hero.title",    "Building Dreams,"),
        Map.entry("hero.subtitle", "Crafting Legacies"),
        Map.entry("hero.tagline",  "Pune's Premier Project Management Consultancy"),
        Map.entry("hero.slideUrls", "[\"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80\",\"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80\",\"https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80\",\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80\"]"),
        Map.entry("about.founder",     "Founder Name"),
        Map.entry("about.founderRole", "Principal Architect & Founder"),
        Map.entry("about.story",
            "HorizonStudio is Pune's most well-known project " +
            "management consulting firm with expertise in construction across Pune. Founded with " +
            "a passion for construction and a 'No Compromise' culture."),
        Map.entry("about.vision",
            "To be a trusted and leading Project Management Consultancy, recognized for delivering " +
            "high-quality residential and commercial projects through professional excellence, " +
            "innovative project controls, and uncompromising integrity."),
        Map.entry("about.mission",
            "To deliver comprehensive project management consultancy services ensuring timely, " +
            "cost-effective, and quality-driven project execution."),
        Map.entry("contact.phone",   "8010790030"),
        Map.entry("contact.email",   "horizonstudio369@gmail.com"),
        Map.entry("contact.address",
            "Ground Floor, Annachi Krupa Niwas, Bholenath Chowk, Kondhwa BK, Pune 411048"),
        Map.entry("contact.mapLink",
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15131.785317454271!2d73.83416045!3d18.5313337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf7bd117eb4b%3A0x67db2cc257216a69!2sShivajinagar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin")
    );

    /** Older builds used underscore keys; frontend expects dotted keys (same as admin save payloads). */
    private static final Map<String, String> LEGACY_TO_CURRENT_KEYS = Map.ofEntries(
        Map.entry("hero_title", "hero.title"),
        Map.entry("hero_subtitle", "hero.subtitle"),
        Map.entry("hero_tagline", "hero.tagline"),
        Map.entry("about_founder", "about.founder"),
        Map.entry("about_founderRole", "about.founderRole"),
        Map.entry("about_story", "about.story"),
        Map.entry("about_vision", "about.vision"),
        Map.entry("about_mission", "about.mission"),
        Map.entry("contact_phone", "contact.phone"),
        Map.entry("contact_email", "contact.email"),
        Map.entry("contact_address", "contact.address"),
        Map.entry("contact_mapLink", "contact.mapLink")
    );

    @Override
    public void run(String... args) {
        migrateLegacySiteConfigKeys();

        int seeded = 0;
        for (Map.Entry<String, String> entry : DEFAULTS.entrySet()) {
            if (siteConfigRepository.findByConfigKey(entry.getKey()).isEmpty()) {
                siteConfigRepository.save(new SiteConfig(entry.getKey(), entry.getValue()));
                seeded++;
            }
        }
        if (seeded > 0) log.info("DataSeeder: inserted {} default config values.", seeded);

        if (adminUserRepository.findByUsername(adminUsername).isEmpty()) {
            AdminUser admin = new AdminUser(adminUsername, passwordEncoder.encode(adminPassword));
            adminUserRepository.save(admin);
            log.info("DataSeeder: inserted default admin user '{}'.", adminUsername);
        }
    }

    private void migrateLegacySiteConfigKeys() {
        for (Map.Entry<String, String> e : LEGACY_TO_CURRENT_KEYS.entrySet()) {
            String oldKey = e.getKey();
            String newKey = e.getValue();
            if (siteConfigRepository.findByConfigKey(newKey).isEmpty()) {
                siteConfigRepository.findByConfigKey(oldKey).ifPresent(row -> {
                    siteConfigRepository.save(new SiteConfig(newKey, row.getConfigValue()));
                    siteConfigRepository.delete(row);
                    log.info("DataSeeder: migrated site_config '{}' -> '{}'.", oldKey, newKey);
                });
            }
        }
    }
}
