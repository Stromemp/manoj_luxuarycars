package com.luxurycars.luxurycars.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "users")
public class User {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank
  @Email
  @Column(unique = true)
  private String email;

  @NotBlank
  private String password;

  @NotBlank
  private String fullName;

  private String phone;

  @Column(nullable = false)
  private String role = "USER"; // "USER" or "ADMIN"

  private boolean emailNotifications = true;
  private boolean smsNotifications = false;
  private boolean newCarAlerts = true;
  private boolean priceDropAlerts = true;
  private boolean newsletterSubscribed = true;

  @OneToOne(mappedBy = "user", cascade = CascadeType.ALL)
  @JsonIgnore
  private UserPreferences preferences;

  public User() {
    this.role = "USER";
  }

  public User(String email, String password, String fullName, String phone) {
    this.email = email;
    this.password = password;
    this.fullName = fullName;
    this.phone = phone;
    this.role = "USER";
  }

  // Getters and Setters
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }

  public String getFullName() { return fullName; }
  public void setFullName(String fullName) { this.fullName = fullName; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }

  public String getRole() { return role; }
  public void setRole(String role) { this.role = role; }

  public boolean isEmailNotifications() { return emailNotifications; }
  public void setEmailNotifications(boolean v) { this.emailNotifications = v; }

  public boolean isSmsNotifications() { return smsNotifications; }
  public void setSmsNotifications(boolean v) { this.smsNotifications = v; }

  public boolean isNewCarAlerts() { return newCarAlerts; }
  public void setNewCarAlerts(boolean v) { this.newCarAlerts = v; }

  public boolean isPriceDropAlerts() { return priceDropAlerts; }
  public void setPriceDropAlerts(boolean v) { this.priceDropAlerts = v; }

  public boolean isNewsletterSubscribed() { return newsletterSubscribed; }
  public void setNewsletterSubscribed(boolean v) { this.newsletterSubscribed = v; }

  public UserPreferences getPreferences() { return preferences; }
  public void setPreferences(UserPreferences preferences) { this.preferences = preferences; }
}