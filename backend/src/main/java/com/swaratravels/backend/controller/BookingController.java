package com.swaratravels.backend.controller;

import com.swaratravels.backend.dto.AdminStats;
import com.swaratravels.backend.dto.BookingRequest;
import com.swaratravels.backend.model.Booking;
import com.swaratravels.backend.service.BookingService;
import com.swaratravels.backend.service.FareService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class BookingController {

    private final BookingService bookingService;
    private final FareService fareService;

    public BookingController(BookingService bookingService, FareService fareService) {
        this.bookingService = bookingService;
        this.fareService = fareService;
    }

    @GetMapping("/cities")
    public String[] cities() {
        return FareService.CITIES;
    }

    @GetMapping("/fare")
    public Map<String, Double> fare(@RequestParam String from, @RequestParam String to) {
        return Map.of("farePerSeat", fareService.getFarePerSeat(from, to));
    }

    @GetMapping("/bookings/mine")
    public List<Booking> myBookings(Authentication authentication) {
        return bookingService.findMine(authentication.getName());
    }

    @GetMapping("/bookings")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public List<Booking> allBookings(
            @RequestParam(required = false) String passenger,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to,
            @RequestParam(required = false) String status) {
        return bookingService.search(passenger, from, to, status);
    }

    @GetMapping("/bookings/{id}")
    public Booking getOne(@PathVariable Long id) {
        return bookingService.findById(id);
    }

    @PostMapping("/bookings")
    public Booking create(@Valid @RequestBody BookingRequest request, Authentication authentication) {
        return bookingService.create(request, authentication.getName());
    }

    @PutMapping("/bookings/{id}")
    public Booking update(@PathVariable Long id, @Valid @RequestBody BookingRequest request,
                           Authentication authentication) {
        boolean isAdmin = isAdmin(authentication);
        return bookingService.update(id, request, authentication.getName(), isAdmin);
    }

    @PatchMapping("/bookings/{id}/cancel")
    public Booking cancel(@PathVariable Long id, Authentication authentication) {
        boolean isAdmin = isAdmin(authentication);
        return bookingService.cancel(id, authentication.getName(), isAdmin);
    }

    @DeleteMapping("/bookings/{id}")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) {
        bookingService.delete(id);
    }

    @GetMapping("/admin/stats")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public AdminStats stats() {
        return bookingService.getStats();
    }

    private boolean isAdmin(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
    }
}
