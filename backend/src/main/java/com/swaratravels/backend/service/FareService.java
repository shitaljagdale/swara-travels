package com.swaratravels.backend.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class FareService {

    public static final String[] CITIES = {
            "Pune", "Mumbai", "Goa", "Nashik", "Nagpur", "Bengaluru", "Delhi", "Hyderabad"
    };

    private final Map<String, Double> routeFares = new HashMap<>();

    public FareService() {
        routeFares.put("Pune-Mumbai", 600.0);
        routeFares.put("Mumbai-Pune", 600.0);
        routeFares.put("Mumbai-Goa", 1800.0);
        routeFares.put("Goa-Mumbai", 1800.0);
        routeFares.put("Pune-Nashik", 450.0);
        routeFares.put("Nashik-Pune", 450.0);
        routeFares.put("Nagpur-Pune", 1500.0);
        routeFares.put("Pune-Nagpur", 1500.0);
        routeFares.put("Pune-Goa", 2000.0);
        routeFares.put("Goa-Pune", 2000.0);
        routeFares.put("Pune-Bengaluru", 2200.0);
        routeFares.put("Bengaluru-Pune", 2200.0);
        routeFares.put("Pune-Delhi", 3500.0);
        routeFares.put("Delhi-Pune", 3500.0);
        routeFares.put("Pune-Hyderabad", 1700.0);
        routeFares.put("Hyderabad-Pune", 1700.0);
    }

    public double getFarePerSeat(String from, String to) {
        if (from == null || to == null || from.equals(to)) {
            return 0.0;
        }
        Double fare = routeFares.get(from + "-" + to);
        if (fare != null) {
            return fare;
        }
        return 700.0 + (Math.abs((from + to).hashCode()) % 1500);
    }
}
