package org.bank.notificationservice.Service;

import lombok.extern.slf4j.Slf4j;
import org.bank.notificationservice.Dto.NotificationRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class notificationService {

    @Value("${notification.sender-email}")
    private String senderEmail;

    @Value("${notification.recipient-email}")
    private String recipientEmail;

    @Autowired
    private JavaMailSender mailSender;

    public ResponseEntity<String> sendNotification(NotificationRequest req) {
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            String to = (req.getRecipientEmail() != null && !req.getRecipientEmail().isBlank())
                    ? req.getRecipientEmail()
                    : recipientEmail;
            mail.setFrom(senderEmail);
            mail.setTo(to);
            mail.setSubject(req.getSubject());
            mail.setText(req.getMessage());

            mailSender.send(mail);

            log.info("Email sent successfully: {}", req.getSubject());
            return ResponseEntity.ok("Email sent: " + req.getSubject());

        } catch (Exception e) {
            log.error("Failed to send email [{}]: {}", req.getSubject(), e.getMessage());
            return ResponseEntity.status(500).body("Failed to send email: " + e.getMessage());
        }
    }
}
