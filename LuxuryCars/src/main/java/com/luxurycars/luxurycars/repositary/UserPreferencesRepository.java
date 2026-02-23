package com.luxurycars.luxurycars.repositary;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;
import com.luxurycars.luxurycars.entity.UserPreferences;

public interface UserPreferencesRepository extends JpaRepository<UserPreferences, Long> {
  Optional<UserPreferences> findByUserId(Long userId);

  @Query("SELECT p FROM UserPreferences p JOIN FETCH p.user")
  List<UserPreferences> findAllWithUser();
}
