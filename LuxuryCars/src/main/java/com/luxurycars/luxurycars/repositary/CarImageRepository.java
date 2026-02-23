package com.luxurycars.luxurycars.repositary;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;
import com.luxurycars.luxurycars.entity.CarImage;
import java.util.List;

public interface CarImageRepository extends JpaRepository<CarImage, Long> {
    List<CarImage> findByCarId(Long carId);

    @Modifying
    @Transactional
    void deleteByCarId(Long carId);
}
