package com.healthnav.service;

import com.healthnav.model.AlgorithmConfig;
import com.healthnav.model.Facility;
import com.healthnav.model.QueueData;
import com.healthnav.repository.AlgorithmConfigRepository;
import com.healthnav.repository.QueueDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class ScoringService {

    @Autowired
    private AlgorithmConfigRepository configRepository;

    @Autowired
    private QueueDataRepository queueRepository;

    public static class ScoredFacility {
        public Facility facility;
        public double score;
        public double distanceKm;
        public double waitMinutes;
        public boolean isAvailable;
        public boolean acceptsInsurance;
        public boolean isBestMatch;
    }

    @Cacheable(value = "facilitySearch", key = "{#userLat, #userLng, #serviceId, #insuranceId}")
    public List<ScoredFacility> rankFacilities(
            List<Facility> facilities,
            double userLat,
            double userLng,
            UUID serviceId,
            UUID insuranceId) {

        AlgorithmConfig config = configRepository.findFirstByOrderByUpdatedAtDesc()
                .orElse(new AlgorithmConfig());

        List<ScoredFacility> scoredList = new ArrayList<>();

        for (Facility f : facilities) {
            ScoredFacility sf = new ScoredFacility();
            sf.facility = f;
            sf.distanceKm = calculateHaversine(userLat, userLng, f.getLatitude().doubleValue(), f.getLongitude().doubleValue());
            
            QueueData queue = queueRepository.findTopByFacilityIdAndServiceIdOrderBySubmittedAtDesc(f.getId(), serviceId)
                    .orElse(null);
            
            sf.waitMinutes = (queue != null) ? queue.getEstimatedWaitMinutes().doubleValue() : 0.0;

            // Check availability and insurance (In real app, query these tables)
            sf.isAvailable = true; 
            sf.acceptsInsurance = true;

            scoredList.add(sf);
        }

        if (scoredList.isEmpty()) return scoredList;

        double dMax = scoredList.stream().mapToDouble(s -> s.distanceKm).max().orElse(1.0);
        double wMax = scoredList.stream().mapToDouble(s -> s.waitMinutes).max().orElse(1.0);

        for (ScoredFacility sf : scoredList) {
            double distanceScore = (dMax == 0) ? 1.0 : 1.0 - (sf.distanceKm / dMax);
            
            double waitScore;
            if (wMax == 0) {
                waitScore = 1.0;
            } else {
                waitScore = 1.0 - (sf.waitMinutes / wMax);
                QueueData queue = queueRepository.findTopByFacilityIdAndServiceIdOrderBySubmittedAtDesc(sf.facility.getId(), serviceId).orElse(null);
                if (queue == null || queue.getSubmittedAt().isBefore(LocalDateTime.now().minusHours(2))) {
                    waitScore = 0.5;
                }
            }

            double availScore = sf.isAvailable ? 1.0 : 0.0;
            double insurScore = (insuranceId == null) ? 0.5 : (sf.acceptsInsurance ? 1.0 : 0.0);

            sf.score = (distanceScore * config.getWeightDistance().doubleValue()) +
                       (waitScore * config.getWeightWaitingTime().doubleValue()) +
                       (availScore * config.getWeightAvailability().doubleValue()) +
                       (insurScore * config.getWeightInsurance().doubleValue());
        }

        scoredList.sort((a, b) -> Double.compare(b.score, a.score));
        if (!scoredList.isEmpty()) {
            scoredList.get(0).isBestMatch = true;
        }

        return scoredList;
    }

    private double calculateHaversine(double lat1, double lon1, double lat2, double lon2) {
        double R = 6371;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}
