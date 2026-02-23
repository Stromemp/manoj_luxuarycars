package com.luxurycars.luxurycars.service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.beans.factory.annotation.Autowired;
import com.luxurycars.luxurycars.repositary.UserRepository;
import com.luxurycars.luxurycars.repositary.UserPreferencesRepository;
import com.luxurycars.luxurycars.entity.User;
import com.luxurycars.luxurycars.entity.UserPreferences;
import java.util.Map;
import java.util.Optional;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class UserService {
  @Autowired
  private UserRepository userRepository;
  
  @Autowired
  private UserPreferencesRepository preferencesRepository;
  
  @Autowired
  private PasswordEncoder passwordEncoder;

  @Autowired
  private NotificationService notificationService;

  public User register(User u) {
    u.setPassword(passwordEncoder.encode(u.getPassword()));
    if (u.getRole() == null || u.getRole().isBlank()) {
      u.setRole("USER");
    }
    User saved = userRepository.save(u);

    // Send welcome email asynchronously
    notificationService.sendWelcomeEmail(saved);

    return saved;
  }

  public Optional<User> findByEmail(String email) {
    return userRepository.findByEmail(email);
  }

  public Optional<User> findById(Long id) {
    return userRepository.findById(id);
  }

  public boolean existsByEmail(String email) {
    return userRepository.existsByEmail(email);
  }

  public UserPreferences savePreferences(UserPreferences preferences) {
    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
    String now = LocalDateTime.now().format(formatter);
    preferences.setCreatedAt(now);
    preferences.setUpdatedAt(now);
    return preferencesRepository.save(preferences);
  }

  public UserPreferences updatePreferences(Long userId, UserPreferences updated) {
    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
    String now = LocalDateTime.now().format(formatter);

    UserPreferences existing = preferencesRepository.findByUserId(userId).orElse(null);

    if (existing == null) {
      // Create new preferences for this user
      User user = userRepository.findById(userId)
          .orElseThrow(() -> new RuntimeException("User not found: " + userId));
      updated.setUser(user);
      updated.setCreatedAt(now);
      updated.setUpdatedAt(now);
      return preferencesRepository.save(updated);
    }

    existing.setPreferredBrands(updated.getPreferredBrands());
    existing.setPreferredModels(updated.getPreferredModels());
    existing.setPreferredCarTypes(updated.getPreferredCarTypes());
    existing.setPreferredColors(updated.getPreferredColors());
    existing.setPreferredFuelTypes(updated.getPreferredFuelTypes());
    existing.setMinimumHorsepower(updated.getMinimumHorsepower());
    existing.setBudgetMin(updated.getBudgetMin());
    existing.setBudgetMax(updated.getBudgetMax());
    existing.setPreferredFeatures(updated.getPreferredFeatures());
    existing.setPurchaseTimeline(updated.getPurchaseTimeline());
    existing.setPurchasePurpose(updated.getPurchasePurpose());
    existing.setUpdatedAt(now);
    
    return preferencesRepository.save(existing);
  }

  public Optional<UserPreferences> getUserPreferences(Long userId) {
    return preferencesRepository.findByUserId(userId);
  }

  public User updateProfile(Long userId, Map<String, Object> body) {
    User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("User not found"));
    
    if (body.containsKey("fullName")) user.setFullName((String) body.get("fullName"));
    if (body.containsKey("phone")) user.setPhone((String) body.get("phone"));
    if (body.containsKey("email")) user.setEmail((String) body.get("email"));
    
    return userRepository.save(user);
  }

  public void updateNotificationSettings(Long userId, Map<String, Boolean> settings) {
    User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("User not found"));
    
    if (settings.containsKey("emailNotifications")) user.setEmailNotifications(settings.get("emailNotifications"));
    if (settings.containsKey("smsNotifications")) user.setSmsNotifications(settings.get("smsNotifications"));
    if (settings.containsKey("newCarAlerts")) user.setNewCarAlerts(settings.get("newCarAlerts"));
    if (settings.containsKey("priceDropAlerts")) user.setPriceDropAlerts(settings.get("priceDropAlerts"));
    if (settings.containsKey("newsletterSubscribed")) user.setNewsletterSubscribed(settings.get("newsletterSubscribed"));
    
    userRepository.save(user);
  }

  public PasswordEncoder passwordEncoder() {
    return passwordEncoder;
  }
}