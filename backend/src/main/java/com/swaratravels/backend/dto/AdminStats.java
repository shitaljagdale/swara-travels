package com.swaratravels.backend.dto;

public class AdminStats {
    private long totalBookings;
    private long totalSeats;
    private double totalRevenue;
    private long cancelledBookings;

    public AdminStats(long totalBookings, long totalSeats, double totalRevenue, long cancelledBookings) {
        this.totalBookings = totalBookings;
        this.totalSeats = totalSeats;
        this.totalRevenue = totalRevenue;
        this.cancelledBookings = cancelledBookings;
    }

    public long getTotalBookings() { return totalBookings; }
    public long getTotalSeats() { return totalSeats; }
    public double getTotalRevenue() { return totalRevenue; }
    public long getCancelledBookings() { return cancelledBookings; }
}
