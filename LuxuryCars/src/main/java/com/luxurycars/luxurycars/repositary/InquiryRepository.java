package com.luxurycars.luxurycars.repositary;

import org.springframework.data.jpa.repository.JpaRepository;
import com.luxurycars.luxurycars.entity.Inquiry;
import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    List<Inquiry> findByStatus(String status);
    List<Inquiry> findByCarId(Long carId);
    List<Inquiry> findAllByOrderByCreatedAtDesc();
}
