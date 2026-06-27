package com.swaratravels.backend.service;

import com.swaratravels.backend.dto.AdminStats;
import com.swaratravels.backend.dto.BookingRequest;
import com.swaratravels.backend.model.Booking;
import com.swaratravels.backend.repository.BookingRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FareService fareService;

    public BookingService(BookingRepository bookingRepository, FareService fareService) {
        this.bookingRepository = bookingRepository;
        this.fareService = fareService;
    }

    public List<Booking> findAll() {
        return bookingRepository.findAllByOrderByIdDesc();
    }

    public List<Booking> findMine(String username) {
        return bookingRepository.findByUsernameOrderByIdDesc(username);
    }

    public Booking findById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found: " + id));
    }

    public Booking create(BookingRequest request, String username) {
        if (request.getFromCity().equals(request.getToCity())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "From and To cities cannot be the same");
        }
        Booking booking = new Booking();
        booking.setPassengerName(request.getPassengerName());
        booking.setFromCity(request.getFromCity());
        booking.setToCity(request.getToCity());
        booking.setTravelDate(request.getTravelDate());
        booking.setSeats(request.getSeats());
        booking.setFarePerSeat(fareService.getFarePerSeat(request.getFromCity(), request.getToCity()));
        booking.setBookedOn(LocalDateTime.now());
        booking.setStatus(Booking.CONFIRMED);
        booking.setUsername(username);
        return bookingRepository.save(booking);
    }

    public Booking update(Long id, BookingRequest request, String username, boolean isAdmin) {
        Booking booking = findById(id);
        assertOwnership(booking, username, isAdmin);
        if (booking.getStatus().equals(Booking.CANCELLED)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot edit a cancelled booking");
        }
        if (request.getFromCity().equals(request.getToCity())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "From and To cities cannot be the same");
        }
        booking.setPassengerName(request.getPassengerName());
        booking.setFromCity(request.getFromCity());
        booking.setToCity(request.getToCity());
        booking.setTravelDate(request.getTravelDate());
        booking.setSeats(request.getSeats());
        booking.setFarePerSeat(fareService.getFarePerSeat(request.getFromCity(), request.getToCity()));
        return bookingRepository.save(booking);
    }

    public Booking cancel(Long id, String username, boolean isAdmin) {
        Booking booking = findById(id);
        assertOwnership(booking, username, isAdmin);
        if (booking.getStatus().equals(Booking.CANCELLED)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Booking already cancelled");
        }
        booking.setStatus(Booking.CANCELLED);
        return bookingRepository.save(booking);
    }

    public void delete(Long id) {
        Booking booking = findById(id);
        bookingRepository.delete(booking);
    }

    private void assertOwnership(Booking booking, String username, boolean isAdmin) {
        if (!isAdmin && !booking.getUsername().equals(username)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only manage your own bookings");
        }
    }

    public List<Booking> search(String passenger, String from, String to, String status) {
        return findAll().stream()
                .filter(b -> passenger == null || passenger.isBlank()
                        || b.getPassengerName().toLowerCase().contains(passenger.toLowerCase()))
                .filter(b -> from == null || from.equalsIgnoreCase("All") || b.getFromCity().equalsIgnoreCase(from))
                .filter(b -> to == null || to.equalsIgnoreCase("All") || b.getToCity().equalsIgnoreCase(to))
                .filter(b -> status == null || status.equalsIgnoreCase("All") || b.getStatus().equalsIgnoreCase(status))
                .toList();
    }

    public AdminStats getStats() {
        List<Booking> all = findAll();
        long total = all.stream().filter(b -> !b.getStatus().equals(Booking.CANCELLED)).count();
        long seats = all.stream().filter(b -> !b.getStatus().equals(Booking.CANCELLED)).mapToLong(Booking::getSeats).sum();
        double revenue = all.stream().filter(b -> !b.getStatus().equals(Booking.CANCELLED))
                .mapToDouble(b -> b.getFarePerSeat() * b.getSeats()).sum();
        long cancelled = all.stream().filter(b -> b.getStatus().equals(Booking.CANCELLED)).count();
        return new AdminStats(total, seats, revenue, cancelled);
    }
}
