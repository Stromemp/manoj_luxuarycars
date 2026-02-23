package com.luxurycars.luxurycars.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.luxurycars.luxurycars.service.UserService;
import com.luxurycars.luxurycars.entity.User;
import com.luxurycars.luxurycars.entity.UserPreferences;
import com.luxurycars.luxurycars.security.JwtUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import java.util.Map;
import java.util.HashMap;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  @Autowired
  private UserService userService;
  
  @Autowired
  private JwtUtils jwtUtils;

  @PostMapping("/register")
  public ResponseEntity<?> register(@Valid @RequestBody User u) {
    if (userService.existsByEmail(u.getEmail())) {
      return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error","Email already exists"));
    }
    if (u.getRole() == null || u.getRole().isBlank()) {
      u.setRole("USER");
    }
    User saved = userService.register(u);
    String token = jwtUtils.generateToken(saved.getEmail(), saved.getRole());
    Map<String, Object> resp = new HashMap<>();
    resp.put("token", token);
    resp.put("email", saved.getEmail());
    resp.put("userId", saved.getId());
    resp.put("role", saved.getRole());
    resp.put("fullName", saved.getFullName());
    return ResponseEntity.ok(resp);
  }

  @PostMapping("/preferences")
  public ResponseEntity<?> savePreferences(@RequestBody UserPreferences preferences) {
    try {
      UserPreferences saved = userService.savePreferences(preferences);
      return ResponseEntity.ok(Map.of("message", "Preferences saved successfully", "preferencesId", saved.getId()));
    } catch (Exception e) {
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
    }
  }

  @GetMapping("/preferences/{userId}")
  public ResponseEntity<?> getPreferences(@PathVariable Long userId) {
    Optional<UserPreferences> opt = userService.getUserPreferences(userId);
    if (opt.isPresent()) {
      return ResponseEntity.ok(opt.get());
    }
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Preferences not found"));
  }

  @PutMapping("/preferences/{userId}")
  public ResponseEntity<?> updatePreferences(@PathVariable Long userId, @RequestBody UserPreferences preferences) {
    try {
      userService.updatePreferences(userId, preferences);
      return ResponseEntity.ok(Map.of("message", "Preferences updated successfully"));
    } catch (Exception e) {
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
    }
  }

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody Map<String,String> body) {
    String email = body.get("email");
    String password = body.get("password");
    return userService.findByEmail(email)
      .map(user -> {
        if (userService.passwordEncoder().matches(password, user.getPassword())) {
          String token = jwtUtils.generateToken(user.getEmail(), user.getRole());
          Map<String, Object> resp = new HashMap<>();
          resp.put("token", token);
          resp.put("email", user.getEmail());
          resp.put("userId", user.getId());
          resp.put("role", user.getRole());
          resp.put("fullName", user.getFullName());
          return ResponseEntity.ok(resp);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid credentials"));
      })
      .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "User not found")));
  }

  @PostMapping("/admin/login")
  public ResponseEntity<?> adminLogin(@RequestBody Map<String,String> body) {
    String email = body.get("email");
    String password = body.get("password");
    return userService.findByEmail(email)
      .map(user -> {
        if (!userService.passwordEncoder().matches(password, user.getPassword())) {
          return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid credentials"));
        }
        if (!"ADMIN".equals(user.getRole())) {
          return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", "Access denied. Admin privileges required."));
        }
        String token = jwtUtils.generateToken(user.getEmail(), user.getRole());
        Map<String, Object> resp = new HashMap<>();
        resp.put("token", token);
        resp.put("email", user.getEmail());
        resp.put("userId", user.getId());
        resp.put("role", user.getRole());
        resp.put("fullName", user.getFullName());
        return ResponseEntity.ok(resp);
      })
      .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "User not found")));
  }

  @GetMapping("/profile/{userId}")
  public ResponseEntity<?> getProfile(@PathVariable Long userId) {
    return userService.findById(userId)
      .map(user -> {
        Map<String, Object> profile = new HashMap<>();
        profile.put("id", user.getId());
        profile.put("email", user.getEmail());
        profile.put("fullName", user.getFullName());
        profile.put("phone", user.getPhone());
        profile.put("role", user.getRole());
        profile.put("emailNotifications", user.isEmailNotifications());
        profile.put("smsNotifications", user.isSmsNotifications());
        profile.put("newCarAlerts", user.isNewCarAlerts());
        profile.put("priceDropAlerts", user.isPriceDropAlerts());
        profile.put("newsletterSubscribed", user.isNewsletterSubscribed());
        return ResponseEntity.ok(profile);
      })
      .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "User not found")));
  }

  @PutMapping("/profile/{userId}")
  public ResponseEntity<?> updateProfile(@PathVariable Long userId, @RequestBody Map<String, Object> body) {
    try {
      userService.updateProfile(userId, body);
      return ResponseEntity.ok(Map.of("message", "Profile updated successfully"));
    } catch (Exception e) {
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
    }
  }

  @PutMapping("/notifications/{userId}")
  public ResponseEntity<?> updateNotifications(@PathVariable Long userId, @RequestBody Map<String, Boolean> body) {
    try {
      userService.updateNotificationSettings(userId, body);
      return ResponseEntity.ok(Map.of("message", "Notification settings updated"));
    } catch (Exception e) {
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
    }
  }
}
