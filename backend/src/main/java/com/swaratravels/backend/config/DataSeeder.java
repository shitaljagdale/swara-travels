package com.swaratravels.backend.config;

import com.swaratravels.backend.model.AppUser;
import com.swaratravels.backend.model.Booking;
import com.swaratravels.backend.repository.BookingRepository;
import com.swaratravels.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, BookingRepository bookingRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.bookingRepository = bookingRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            userRepository.save(new AppUser("admin", passwordEncoder.encode("admin123"), "Admin Sharma", "ADMIN"));
            userRepository.save(new AppUser("user", passwordEncoder.encode("user123"), "Rahul Sharma", "USER"));
        }

        if (bookingRepository.count() == 0) {
            bookingRepository.save(booking("Rahul Sharma", "Pune", "Mumbai", LocalDate.now().plusDays(5), 2, 600.0, Booking.CONFIRMED, "user"));
            bookingRepository.save(booking("Sneha Patil", "Mumbai", "Goa", LocalDate.now().plusDays(8), 1, 1800.0, Booking.CONFIRMED, "user"));
            bookingRepository.save(booking("Amit Kulkarni", "Pune", "Nashik", LocalDate.now().plusDays(12), 3, 450.0, Booking.CONFIRMED, "user"));
            bookingRepository.save(booking("Priya Deshmukh", "Nagpur", "Pune", LocalDate.now().plusDays(10), 1, 1500.0, Booking.CANCELLED, "user"));
        }
    }

    private Booking booking(String passenger, String from, String to, LocalDate date, int seats,
                             double fare, String status, String username) {
        Booking b = new Booking();
        b.setPassengerName(passenger);
        b.setFromCity(from);
        b.setToCity(to);
        b.setTravelDate(date);
        b.setBookedOn(LocalDateTime.now().minusDays(2));
        b.setSeats(seats);
        b.setFarePerSeat(fare);
        b.setStatus(status);
        b.setUsername(username);
        return b;
    }
}
