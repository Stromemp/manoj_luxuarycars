package com.luxurycars.luxurycars.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import com.luxurycars.luxurycars.repositary.UserPreferencesRepository;
import com.luxurycars.luxurycars.entity.Car;
import com.luxurycars.luxurycars.entity.User;
import com.luxurycars.luxurycars.entity.UserPreferences;

import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    @Autowired
    private UserPreferencesRepository userPreferencesRepository;

    @Autowired
    private EmailService emailService;

    /**
     * Send welcome email to a newly registered user.
     */
    @Async
    public void sendWelcomeEmail(User user) {
        try {
            String subject = "Welcome to Luxury Cars, " + user.getFullName() + "!";
            String text = "Dear " + user.getFullName() + ",\n\n" +
                    "Welcome to Luxury Cars! We're thrilled to have you on board.\n\n" +
                    "Here's what you can do:\n" +
                    "  • Browse our exclusive collection of luxury vehicles (starting at $500,000+)\n" +
                    "  • Set your car preferences to receive personalized new arrival alerts\n" +
                    "  • Submit inquiries and schedule test drives\n" +
                    "  • Get notified instantly when a car matching your taste is added\n\n" +
                    "To get the best experience, head over to your dashboard and set up your preferences. " +
                    "That way, we'll email you the moment a car matching your interests becomes available.\n\n" +
                    "If you have any questions, don't hesitate to reach out.\n\n" +
                    "Best regards,\n" +
                    "The Luxury Cars Team";

            emailService.sendSimpleMessage(user.getEmail(), subject, text);
        } catch (Exception e) {
            System.err.println("Failed to send welcome email to " + user.getEmail() + ": " + e.getMessage());
        }
    }

    /**
     * Notify all users whose preferences match the newly added car.
     * Matching logic: A user is notified if ANY of their set preference fields
     * matches the car (OR logic across fields).
     * Each comma-separated preference field is split and compared individually.
     */
    @Async
    public void notifyMatchingUsers(Car car) {
        try {
            List<UserPreferences> allPreferences = userPreferencesRepository.findAllWithUser();

            for (UserPreferences pref : allPreferences) {
                User user = pref.getUser();
                if (user == null || user.getEmail() == null) continue;
                if (!user.isEmailNotifications() || !user.isNewCarAlerts()) continue;

                List<String> matchReasons = getMatchReasons(pref, car);
                if (matchReasons.isEmpty()) continue;

                String subject = "🚗 New Arrival Matching Your Preferences: "
                        + car.getYear() + " " + car.getBrand() + " " + car.getModel();

                StringBuilder text = new StringBuilder();
                text.append("Hello ").append(user.getFullName()).append(",\n\n");
                text.append("Great news! A new car was just added that matches your preferences:\n\n");
                text.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
                text.append(car.getYear()).append(" ").append(car.getBrand()).append(" ").append(car.getModel()).append("\n");
                text.append("Price: $").append(String.format("%,.0f", car.getPrice())).append("\n");
                if (car.getCarType() != null) text.append("Type: ").append(car.getCarType()).append("\n");
                if (car.getColor() != null) text.append("Color: ").append(car.getColor()).append("\n");
                if (car.getFuelType() != null) text.append("Fuel: ").append(car.getFuelType()).append("\n");
                if (car.getEngine() != null) text.append("Engine: ").append(car.getEngine()).append("\n");
                if (car.getHorsepower() != null) text.append("Horsepower: ").append(car.getHorsepower()).append(" HP\n");
                if (car.getTransmission() != null) text.append("Transmission: ").append(car.getTransmission()).append("\n");
                text.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
                text.append("Matched your preferences on: ").append(String.join(", ", matchReasons)).append("\n\n");
                text.append("Visit our website to view full details and schedule a test drive!\n\n");
                text.append("Best regards,\nLuxury Cars Team");

                emailService.sendSimpleMessage(user.getEmail(), subject, text.toString());
                System.out.println("Notification sent to " + user.getEmail() + " for car: " + car.getBrand() + " " + car.getModel());
            }
        } catch (Exception e) {
            System.err.println("Error notifying users about new car: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Check all preference fields against the car and return a list of matched reasons.
     * Returns empty list if no match.
     */
    private List<String> getMatchReasons(UserPreferences pref, Car car) {
        java.util.ArrayList<String> reasons = new java.util.ArrayList<>();

        // Brand match
        if (car.getBrand() != null && pref.getPreferredBrands() != null) {
            if (containsIgnoreCase(pref.getPreferredBrands(), car.getBrand())) {
                reasons.add("Brand (" + car.getBrand() + ")");
            }
        }

        // Model match
        if (car.getModel() != null && pref.getPreferredModels() != null) {
            if (containsIgnoreCase(pref.getPreferredModels(), car.getModel())) {
                reasons.add("Model (" + car.getModel() + ")");
            }
        }

        // Car Type match
        if (car.getCarType() != null && pref.getPreferredCarTypes() != null) {
            if (containsIgnoreCase(pref.getPreferredCarTypes(), car.getCarType())) {
                reasons.add("Type (" + car.getCarType() + ")");
            }
        }

        // Color match
        if (car.getColor() != null && pref.getPreferredColors() != null) {
            if (containsIgnoreCase(pref.getPreferredColors(), car.getColor())) {
                reasons.add("Color (" + car.getColor() + ")");
            }
        }

        // Fuel Type match
        if (car.getFuelType() != null && pref.getPreferredFuelTypes() != null) {
            if (containsIgnoreCase(pref.getPreferredFuelTypes(), car.getFuelType())) {
                reasons.add("Fuel Type (" + car.getFuelType() + ")");
            }
        }

        // Features match (any overlapping feature)
        if (car.getFeatures() != null && pref.getPreferredFeatures() != null) {
            Set<String> carFeatures = splitAndNormalize(car.getFeatures());
            Set<String> prefFeatures = splitAndNormalize(pref.getPreferredFeatures());
            Set<String> matchedFeatures = prefFeatures.stream()
                    .filter(pf -> carFeatures.stream().anyMatch(cf -> cf.contains(pf) || pf.contains(cf)))
                    .collect(Collectors.toSet());
            if (!matchedFeatures.isEmpty()) {
                reasons.add("Features (" + String.join(", ", matchedFeatures) + ")");
            }
        }

        // Horsepower match (car meets or exceeds minimum)
        if (car.getHorsepower() != null && pref.getMinimumHorsepower() != null) {
            if (car.getHorsepower() >= pref.getMinimumHorsepower()) {
                reasons.add("Horsepower (" + car.getHorsepower() + " HP ≥ " + pref.getMinimumHorsepower() + " HP min)");
            }
        }

        // Budget match (car price within user's budget range)
        if (car.getPrice() != null) {
            boolean minOk = (pref.getBudgetMin() == null || car.getPrice() >= pref.getBudgetMin());
            boolean maxOk = (pref.getBudgetMax() == null || car.getPrice() <= pref.getBudgetMax());
            if (pref.getBudgetMin() != null || pref.getBudgetMax() != null) {
                if (minOk && maxOk) {
                    String range = "";
                    if (pref.getBudgetMin() != null) range += "$" + String.format("%,d", pref.getBudgetMin());
                    range += " - ";
                    if (pref.getBudgetMax() != null) range += "$" + String.format("%,d", pref.getBudgetMax());
                    reasons.add("Budget (" + range.trim() + ")");
                }
            }
        }

        return reasons;
    }

    /**
     * Check if a comma-separated string contains a value (case-insensitive, trimmed).
     */
    private boolean containsIgnoreCase(String commaSeparated, String value) {
        if (commaSeparated == null || value == null) return false;
        return Arrays.stream(commaSeparated.split(","))
                .map(String::trim)
                .anyMatch(item -> item.equalsIgnoreCase(value.trim()));
    }

    /**
     * Split comma-separated string into a normalized lowercase set.
     */
    private Set<String> splitAndNormalize(String commaSeparated) {
        if (commaSeparated == null || commaSeparated.isBlank()) return Set.of();
        return Arrays.stream(commaSeparated.split(","))
                .map(s -> s.trim().toLowerCase())
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toSet());
    }
}
