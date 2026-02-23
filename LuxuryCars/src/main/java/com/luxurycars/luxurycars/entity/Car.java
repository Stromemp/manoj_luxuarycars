package com.luxurycars.luxurycars.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.util.List;
import java.util.ArrayList;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Table(name = "cars")
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String brand;

    @NotBlank
    private String model;

    @NotNull
    private Integer year;

    @NotNull
    @DecimalMin(value = "500000.0", message = "Only cars priced above $500,000 are allowed")
    private Double price;

    private String color;
    private String interiorColor;
    private String carType;
    private Integer horsepower;
    private Integer mileage;
    private String fuelType;
    private String transmission;
    private Integer numberOfDoors;
    private Integer numberOfSeats;
    private String drivetrain; // AWD, RWD, FWD
    private String engine; // e.g. "4.0L Twin-Turbo V8"
    private Integer topSpeed; // mph
    private String acceleration; // e.g. "0-60 in 2.9s"
    private Integer torque; // lb-ft
    private String vin; // Vehicle Identification Number
    private String stockNumber;

    @Column(name = "`condition`")
    private String condition; // New, Certified Pre-Owned, Used

    // Comfort & Convenience
    @Column(length = 2000)
    private String features; // comma-separated: "Sunroof,Navigation,Heated Seats,..."

    // Safety features
    @Column(length = 1000)
    private String safetyFeatures; // comma-separated

    // Entertainment
    @Column(length = 1000)
    private String entertainmentFeatures; // comma-separated

    // Performance
    @Column(length = 1000)
    private String performanceFeatures; // comma-separated

    // Ownership
    private String warranty; // e.g. "4 years / 50,000 miles"
    private Integer previousOwners;
    private String serviceHistory; // "Full", "Partial", "None"
    private boolean accidentFree = true;

    @OneToMany(mappedBy = "car", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JsonManagedReference
    private List<CarImage> images = new ArrayList<>();

    @Transient
    private List<String> imageUrls;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String highlights; // Key selling points, comma-separated

    private String status;
    private String createdAt;

    public Car() {
        this.status = "Available";
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public String getInteriorColor() { return interiorColor; }
    public void setInteriorColor(String interiorColor) { this.interiorColor = interiorColor; }

    public String getCarType() { return carType; }
    public void setCarType(String carType) { this.carType = carType; }

    public Integer getHorsepower() { return horsepower; }
    public void setHorsepower(Integer horsepower) { this.horsepower = horsepower; }

    public Integer getMileage() { return mileage; }
    public void setMileage(Integer mileage) { this.mileage = mileage; }

    public String getFuelType() { return fuelType; }
    public void setFuelType(String fuelType) { this.fuelType = fuelType; }

    public String getTransmission() { return transmission; }
    public void setTransmission(String transmission) { this.transmission = transmission; }

    public Integer getNumberOfDoors() { return numberOfDoors; }
    public void setNumberOfDoors(Integer numberOfDoors) { this.numberOfDoors = numberOfDoors; }

    public Integer getNumberOfSeats() { return numberOfSeats; }
    public void setNumberOfSeats(Integer numberOfSeats) { this.numberOfSeats = numberOfSeats; }

    public String getDrivetrain() { return drivetrain; }
    public void setDrivetrain(String drivetrain) { this.drivetrain = drivetrain; }

    public String getEngine() { return engine; }
    public void setEngine(String engine) { this.engine = engine; }

    public Integer getTopSpeed() { return topSpeed; }
    public void setTopSpeed(Integer topSpeed) { this.topSpeed = topSpeed; }

    public String getAcceleration() { return acceleration; }
    public void setAcceleration(String acceleration) { this.acceleration = acceleration; }

    public Integer getTorque() { return torque; }
    public void setTorque(Integer torque) { this.torque = torque; }

    public String getVin() { return vin; }
    public void setVin(String vin) { this.vin = vin; }

    public String getStockNumber() { return stockNumber; }
    public void setStockNumber(String stockNumber) { this.stockNumber = stockNumber; }

    public String getCondition() { return condition; }
    public void setCondition(String condition) { this.condition = condition; }

    public String getFeatures() { return features; }
    public void setFeatures(String features) { this.features = features; }

    public String getSafetyFeatures() { return safetyFeatures; }
    public void setSafetyFeatures(String safetyFeatures) { this.safetyFeatures = safetyFeatures; }

    public String getEntertainmentFeatures() { return entertainmentFeatures; }
    public void setEntertainmentFeatures(String entertainmentFeatures) { this.entertainmentFeatures = entertainmentFeatures; }

    public String getPerformanceFeatures() { return performanceFeatures; }
    public void setPerformanceFeatures(String performanceFeatures) { this.performanceFeatures = performanceFeatures; }

    public String getWarranty() { return warranty; }
    public void setWarranty(String warranty) { this.warranty = warranty; }

    public Integer getPreviousOwners() { return previousOwners; }
    public void setPreviousOwners(Integer previousOwners) { this.previousOwners = previousOwners; }

    public String getServiceHistory() { return serviceHistory; }
    public void setServiceHistory(String serviceHistory) { this.serviceHistory = serviceHistory; }

    public boolean isAccidentFree() { return accidentFree; }
    public void setAccidentFree(boolean accidentFree) { this.accidentFree = accidentFree; }

    public List<CarImage> getImages() { return images; }
    public void setImages(List<CarImage> images) { this.images = images; }

    public List<String> getImageUrls() { return imageUrls; }
    public void setImageUrls(List<String> imageUrls) { this.imageUrls = imageUrls; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getHighlights() { return highlights; }
    public void setHighlights(String highlights) { this.highlights = highlights; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
