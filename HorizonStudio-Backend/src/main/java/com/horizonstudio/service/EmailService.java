package com.horizonstudio.service;

import com.horizonstudio.model.Inquiry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    /**
     * Sends notification to admin when a new inquiry is submitted.
     * Runs asynchronously so it doesn't block the HTTP response.
     */
    @Async
    public void sendNewInquiryNotification(Inquiry inquiry) {
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(fromEmail);
            msg.setTo(adminEmail);
            msg.setSubject("New Inquiry from " + inquiry.getName() + " — HorizonStudio");
            msg.setText(buildInquiryEmail(inquiry));
            mailSender.send(msg);
            log.info("Inquiry notification sent to {}", adminEmail);
        } catch (Exception e) {
            log.error("Failed to send inquiry email: {}", e.getMessage());
        }
    }

    /**
     * Sends confirmation email to the client who submitted the inquiry.
     */
    @Async
    public void sendClientConfirmation(Inquiry inquiry) {
        if (inquiry.getEmail() == null || inquiry.getEmail().isBlank()) return;
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setFrom(fromEmail);
            msg.setTo(inquiry.getEmail());
            msg.setSubject("Thank you for reaching out — HorizonStudio");
            msg.setText(buildClientConfirmationEmail(inquiry));
            mailSender.send(msg);
            log.info("Confirmation email sent to {}", inquiry.getEmail());
        } catch (Exception e) {
            log.error("Failed to send client confirmation email: {}", e.getMessage());
        }
    }

    private String buildInquiryEmail(Inquiry inquiry) {
        return String.format("""
                NEW INQUIRY — HorizonStudio
                ─────────────────────────────
                Name    : %s
                Phone   : %s
                Email   : %s
                Date    : %s
                
                Message :
                %s
                ─────────────────────────────
                Login to admin panel to mark as contacted.
                """,
                inquiry.getName(),
                inquiry.getPhone(),
                inquiry.getEmail() != null ? inquiry.getEmail() : "—",
                inquiry.getCreatedAt(),
                inquiry.getMessage()
        );
    }

    private String buildClientConfirmationEmail(Inquiry inquiry) {
        return String.format("""
                Dear %s,
                
                Thank you for contacting HorizonStudio.
                
                We have received your inquiry and our team will get back to you within 24 hours.
                
                Your message:
                "%s"
                
                For urgent matters, please call us directly at: 8010790030
                
                Warm regards,
                HorizonStudio Team
                Passionate about construction with "No Compromise" Culture
                Kondhwa BK, Pune 411048
                """,
                inquiry.getName(),
                inquiry.getMessage()
        );
    }
}
