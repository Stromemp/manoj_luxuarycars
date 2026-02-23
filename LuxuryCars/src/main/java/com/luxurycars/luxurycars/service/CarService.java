package com.luxurycars.luxurycars.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import com.luxurycars.luxurycars.repositary.CarRepository;
import com.luxurycars.luxurycars.repositary.CarImageRepository;
import com.luxurycars.luxurycars.entity.Car;
import com.luxurycars.luxurycars.entity.CarImage;
import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class CarService {
    @Autowired
    private CarRepository carRepository;

    @Autowired
    private CarImageRepository carImageRepository;

    @Autowired
    private NotificationService notificationService;

    private static final double MIN_PRICE = 500000.0;

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public Optional<Car> getCarById(Long id) {
        return carRepository.findById(id);
    }

    @Transactional
    public Car addCar(Car car) {
        // Enforce minimum price of $500,000
        if (car.getPrice() == null || car.getPrice() < MIN_PRICE) {
            throw new IllegalArgumentException("Only cars priced at $500,000 or above are allowed. Current price: $" + car.getPrice());
        }

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        car.setCreatedAt(LocalDateTime.now().format(formatter));
        if (car.getStatus() == null || car.getStatus().isBlank()) {
            car.setStatus("Available");
        }
        Car saved = carRepository.save(car);

        // Save images from the transient imageUrls list
        if (car.getImageUrls() != null) {
            for (String url : car.getImageUrls()) {
                if (url != null && !url.isBlank()) {
                    CarImage img = new CarImage(url.trim(), saved);
                    saved.getImages().add(img);
                }
            }
            carRepository.save(saved);
        }

        // Notify users whose preferences match this car (async, won't block response)
        notificationService.notifyMatchingUsers(saved);

        return saved;
    }

    @Transactional
    public Car updateCar(Long id, Car updatedCar) {
        // Enforce minimum price
        if (updatedCar.getPrice() != null && updatedCar.getPrice() < MIN_PRICE) {
            throw new IllegalArgumentException("Only cars priced at $500,000 or above are allowed.");
        }

        return carRepository.findById(id).map(car -> {
            car.setBrand(updatedCar.getBrand());
            car.setModel(updatedCar.getModel());
            car.setYear(updatedCar.getYear());
            car.setPrice(updatedCar.getPrice());
            car.setColor(updatedCar.getColor());
            car.setInteriorColor(updatedCar.getInteriorColor());
            car.setCarType(updatedCar.getCarType());
            car.setHorsepower(updatedCar.getHorsepower());
            car.setMileage(updatedCar.getMileage());
            car.setFuelType(updatedCar.getFuelType());
            car.setTransmission(updatedCar.getTransmission());
            car.setNumberOfDoors(updatedCar.getNumberOfDoors());
            car.setNumberOfSeats(updatedCar.getNumberOfSeats());
            car.setDrivetrain(updatedCar.getDrivetrain());
            car.setEngine(updatedCar.getEngine());
            car.setTopSpeed(updatedCar.getTopSpeed());
            car.setAcceleration(updatedCar.getAcceleration());
            car.setTorque(updatedCar.getTorque());
            car.setVin(updatedCar.getVin());
            car.setStockNumber(updatedCar.getStockNumber());
            car.setCondition(updatedCar.getCondition());
            car.setFeatures(updatedCar.getFeatures());
            car.setSafetyFeatures(updatedCar.getSafetyFeatures());
            car.setEntertainmentFeatures(updatedCar.getEntertainmentFeatures());
            car.setPerformanceFeatures(updatedCar.getPerformanceFeatures());
            car.setWarranty(updatedCar.getWarranty());
            car.setPreviousOwners(updatedCar.getPreviousOwners());
            car.setServiceHistory(updatedCar.getServiceHistory());
            car.setAccidentFree(updatedCar.isAccidentFree());
            car.setDescription(updatedCar.getDescription());
            car.setHighlights(updatedCar.getHighlights());
            car.setStatus(updatedCar.getStatus());

            // Update images
            carImageRepository.deleteByCarId(id);
            carImageRepository.flush();
            car.getImages().clear();

            if (updatedCar.getImageUrls() != null) {
                for (String url : updatedCar.getImageUrls()) {
                    if (url != null && !url.isBlank()) {
                        CarImage img = new CarImage(url.trim(), car);
                        car.getImages().add(img);
                    }
                }
            }

            return carRepository.save(car);
        }).orElseThrow(() -> new RuntimeException("Car not found with id: " + id));
    }

    @Transactional
    public void deleteCar(Long id) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found with id: " + id));
        carImageRepository.deleteByCarId(id);
        carImageRepository.flush();
        carRepository.delete(car);
    }

    public List<Car> getCarsByBrand(String brand) {
        return carRepository.findByBrand(brand);
    }

    public List<Car> getCarsByStatus(String status) {
        return carRepository.findByStatus(status);
    }
}
