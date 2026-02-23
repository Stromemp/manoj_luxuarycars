package com.luxurycars.luxurycars.repositary;

import org.springframework.data.jpa.repository.JpaRepository;
import com.luxurycars.luxurycars.entity.Car;
import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByBrand(String brand);

    List<Car> findByStatus(String status);

    List<Car> findByCarType(String carType);
}
