package com.luxurycars.luxurycars.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "user_preferences")
public class UserPreferences {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @OneToOne
  @JoinColumn(name = "user_id", nullable = false, unique = true)
  private User user;

  // Multi-select preferences stored as comma-separated values
  @Column(length = 1000)
  private String preferredBrands; // e.g. "BMW,Ferrari,Porsche"

  @Column(length = 1000)
  private String preferredModels; // e.g. "911,F8,X5"

  @Column(length = 500)
  private String preferredCarTypes; // e.g. "SUV,Coupe,Sports"

  @Column(length = 500)
  private String preferredColors; // e.g. "Black,White,Red"

  @Column(length = 500)
  private String preferredFuelTypes; // e.g. "Gasoline,Electric"

  private Integer minimumHorsepower;
  private Long budgetMin;
  private Long budgetMax;

  @Column(length = 500)
  private String preferredFeatures; // e.g. "Sunroof,Navigation,Leather Seats"

  private String purchaseTimeline; // "Immediately", "1-3 months", "3-6 months", "Just Browsing"
  private String purchasePurpose; // "Personal", "Business", "Gift", "Collection"

  private String createdAt;
  private String updatedAt;

  public UserPreferences() {}

  // Getters and Setters
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public User getUser() { return user; }
  public void setUser(User user) { this.user = user; }

  public String getPreferredBrands() { return preferredBrands; }
  public void setPreferredBrands(String preferredBrands) { this.preferredBrands = preferredBrands; }

  public String getPreferredModels() { return preferredModels; }
  public void setPreferredModels(String preferredModels) { this.preferredModels = preferredModels; }

  public String getPreferredCarTypes() { return preferredCarTypes; }
  public void setPreferredCarTypes(String preferredCarTypes) { this.preferredCarTypes = preferredCarTypes; }

  public String getPreferredColors() { return preferredColors; }
  public void setPreferredColors(String preferredColors) { this.preferredColors = preferredColors; }

  public String getPreferredFuelTypes() { return preferredFuelTypes; }
  public void setPreferredFuelTypes(String preferredFuelTypes) { this.preferredFuelTypes = preferredFuelTypes; }

  public Integer getMinimumHorsepower() { return minimumHorsepower; }
  public void setMinimumHorsepower(Integer minimumHorsepower) { this.minimumHorsepower = minimumHorsepower; }

  public Long getBudgetMin() { return budgetMin; }
  public void setBudgetMin(Long budgetMin) { this.budgetMin = budgetMin; }

  public Long getBudgetMax() { return budgetMax; }
  public void setBudgetMax(Long budgetMax) { this.budgetMax = budgetMax; }

  public String getPreferredFeatures() { return preferredFeatures; }
  public void setPreferredFeatures(String preferredFeatures) { this.preferredFeatures = preferredFeatures; }

  public String getPurchaseTimeline() { return purchaseTimeline; }
  public void setPurchaseTimeline(String purchaseTimeline) { this.purchaseTimeline = purchaseTimeline; }

  public String getPurchasePurpose() { return purchasePurpose; }
  public void setPurchasePurpose(String purchasePurpose) { this.purchasePurpose = purchasePurpose; }

  public String getCreatedAt() { return createdAt; }
  public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

  public String getUpdatedAt() { return updatedAt; }
  public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }
}
