package com.healthnav.controller;

import com.healthnav.model.*;
import com.healthnav.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    @Autowired
    private FacilityRepository facilityRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AlgorithmConfigRepository configRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // --- Facility Management ---
    @GetMapping("/facilities")
    public List<Facility> getAllFacilities() {
        return facilityRepository.findAll();
    }

    @PostMapping("/facilities")
    public Facility createFacility(@RequestBody Facility facility) {
        facility.setCreatedAt(LocalDateTime.now());
        return facilityRepository.save(facility);
    }

    @PutMapping("/facilities/{id}")
    public ResponseEntity<Facility> updateFacility(@PathVariable UUID id, @RequestBody Facility details) {
        return facilityRepository.findById(id).map(f -> {
            f.setName(details.getName());
            f.setLevel(details.getLevel());
            f.setAddress(details.getAddress());
            f.setLatitude(details.getLatitude());
            f.setLongitude(details.getLongitude());
            f.setIsActive(details.getIsActive());
            f.setUpdatedAt(LocalDateTime.now());
            return ResponseEntity.ok(facilityRepository.save(f));
        }).orElse(ResponseEntity.notFound().build());
    }

    // --- Algorithm Configuration ---
    @GetMapping("/algorithm-config")
    public AlgorithmConfig getConfig() {
        return configRepository.findFirstByOrderByUpdatedAtDesc().orElse(new AlgorithmConfig());
    }

    @PutMapping("/algorithm-config")
    public ResponseEntity<?> updateConfig(@RequestBody AlgorithmConfig config) {
        // Validation: weights must sum to 1.0
        double sum = config.getWeightDistance().doubleValue() + 
                     config.getWeightWaitingTime().doubleValue() + 
                     config.getWeightAvailability().doubleValue() + 
                     config.getWeightInsurance().doubleValue();
        
        if (Math.abs(sum - 1.0) > 0.001) {
            return ResponseEntity.badRequest().body("Weights must sum exactly to 1.0");
        }

        config.setUpdatedAt(LocalDateTime.now());
        AlgorithmConfig saved = configRepository.save(config);
        return ResponseEntity.ok(saved);
    }

    // --- User Management ---
    @PostMapping("/users")
    public User createStaffUser(@RequestBody User user) {
        user.setPasswordHash(passwordEncoder.encode("Default@123")); // Default password for new staff
        user.setCreatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    // --- Audit Logs ---
    @GetMapping("/audit-logs")
    public List<AuditLog> getAuditLogs() {
        return auditLogRepository.findAll();
    }
}
