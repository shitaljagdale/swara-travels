package com.swaratravels.backend.repository;

import com.swaratravels.backend.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUsernameOrderByIdDesc(String username);
    List<Booking> findAllByOrderByIdDesc();
}
