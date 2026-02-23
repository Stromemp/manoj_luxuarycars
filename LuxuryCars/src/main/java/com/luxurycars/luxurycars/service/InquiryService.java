package com.luxurycars.luxurycars.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.luxurycars.luxurycars.repositary.InquiryRepository;
import com.luxurycars.luxurycars.entity.Inquiry;
import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class InquiryService {

    @Autowired
    private InquiryRepository inquiryRepository;

    @Autowired
    private EmailService emailService;

    public Inquiry saveInquiry(Inquiry inquiry) {
        Inquiry saved = inquiryRepository.save(inquiry);

        // Notify Admin
        String adminEmail = "manojpotluri9999@gmail.com";
        String subject = "New Inquiry from " + inquiry.getName();
        String text = "New inquiry received:\n\n" +
                "Name: " + inquiry.getName() + "\n" +
                "Email: " + inquiry.getEmail() + "\n" +
                "Phone: " + inquiry.getPhone() + "\n" +
                "Type: " + (inquiry.getInquiryType() != null ? inquiry.getInquiryType() : "General") + "\n" +
                "Car: " + (inquiry.getCarDetails() != null ? inquiry.getCarDetails() : "General Inquiry") + "\n\n" +
                "Message:\n" + inquiry.getMessage();

        emailService.sendSimpleMessage(adminEmail, subject, text);

        // Send auto-acknowledgment to customer
        String ackSubject = "Thank you for contacting Luxury Cars";
        String ackText = "Dear " + inquiry.getName() + ",\n\n" +
                "Thank you for your inquiry. We have received your message and a member of our team will get back to you shortly.\n\n" +
                "Inquiry Reference: #" + saved.getId() + "\n\n" +
                "Best regards,\nLuxury Cars Team";
        emailService.sendSimpleMessage(inquiry.getEmail(), ackSubject, ackText);

        return saved;
    }

    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<Inquiry> getInquiryById(Long id) {
        return inquiryRepository.findById(id);
    }

    public Inquiry updateStatus(Long id, String status) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));
        inquiry.setStatus(status);
        if ("Responded".equals(status)) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
            inquiry.setRespondedAt(LocalDateTime.now().format(formatter));
        }
        return inquiryRepository.save(inquiry);
    }

    public Inquiry updateInquiry(Long id, Inquiry updated) {
        Inquiry existing = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));
        if (updated.getStatus() != null) existing.setStatus(updated.getStatus());
        if (updated.getPriority() != null) existing.setPriority(updated.getPriority());
        if (updated.getAdminNotes() != null) existing.setAdminNotes(updated.getAdminNotes());
        if (updated.getAssignedTo() != null) existing.setAssignedTo(updated.getAssignedTo());
        return inquiryRepository.save(existing);
    }

    public void deleteInquiry(Long id) {
        inquiryRepository.deleteById(id);
    }

    public void respondToInquiry(Long id, String responseMessage, String adminEmail) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));

        String subject = "Re: Your Inquiry about " + 
                (inquiry.getCarDetails() != null ? inquiry.getCarDetails() : "Luxury Cars");
        String text = "Dear " + inquiry.getName() + ",\n\n" +
                responseMessage + "\n\n" +
                "Best regards,\nLuxury Cars Team";

        emailService.sendSimpleMessage(inquiry.getEmail(), subject, text);

        inquiry.setStatus("Responded");
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        inquiry.setRespondedAt(LocalDateTime.now().format(formatter));
        if (adminEmail != null) inquiry.setAssignedTo(adminEmail);
        inquiryRepository.save(inquiry);
    }
}
