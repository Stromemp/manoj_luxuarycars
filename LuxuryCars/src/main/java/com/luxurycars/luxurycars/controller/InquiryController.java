package com.luxurycars.luxurycars.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import com.luxurycars.luxurycars.service.InquiryService;
import com.luxurycars.luxurycars.entity.Inquiry;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    @Autowired
    private InquiryService inquiryService;

    @PostMapping
    public ResponseEntity<?> createInquiry(@RequestBody Inquiry inquiry) {
        try {
            Inquiry saved = inquiryService.saveInquiry(inquiry);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Inquiry sent successfully", "id", saved.getId()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", "Failed to send inquiry"));
        }
    }

    // Admin endpoints
    @GetMapping
    public ResponseEntity<List<Inquiry>> getAllInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getInquiryById(@PathVariable Long id) {
        return inquiryService.getInquiryById(id)
                .map(inq -> ResponseEntity.ok((Object) inq))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Inquiry not found")));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateInquiryStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            Inquiry updated = inquiryService.updateStatus(id, body.get("status"));
            return ResponseEntity.ok(Map.of("message", "Status updated"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateInquiry(@PathVariable Long id, @RequestBody Inquiry inquiry) {
        try {
            Inquiry updated = inquiryService.updateInquiry(id, inquiry);
            return ResponseEntity.ok(Map.of("message", "Inquiry updated"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteInquiry(@PathVariable Long id) {
        try {
            inquiryService.deleteInquiry(id);
            return ResponseEntity.ok(Map.of("message", "Inquiry deleted"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Inquiry not found"));
        }
    }

    @PostMapping("/{id}/respond")
    public ResponseEntity<?> respondToInquiry(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            inquiryService.respondToInquiry(id, body.get("responseMessage"), body.get("adminEmail"));
            return ResponseEntity.ok(Map.of("message", "Response sent to customer"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }
}
