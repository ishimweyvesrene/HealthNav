package com.healthnav.controller;

import com.healthnav.model.Facility;
import com.healthnav.repository.FacilityRepository;
import com.healthnav.service.ScoringService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/facilities")
public class FacilityController {

    @Autowired
    private FacilityRepository facilityRepository;

    @Autowired
    private ScoringService scoringService;

    @GetMapping("/search")
    public ResponseEntity<?> searchFacilities(
            @RequestParam double lat,
            @RequestParam double lng,
            @RequestParam UUID serviceId,
            @RequestParam(required = false) UUID insuranceId) {
        
        List<Facility> facilities = facilityRepository.findAll();
        List<ScoringService.ScoredFacility> results = scoringService.rankFacilities(
                facilities, lat, lng, serviceId, insuranceId
        );
        
        return ResponseEntity.ok(results);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFacilityDetails(@PathVariable UUID id) {
        return facilityRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
