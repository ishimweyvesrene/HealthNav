package com.healthnav.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@Service
public class OsrmService {

    private final String OSRM_BASE_URL = "http://router.project-osrm.org/route/v1/driving/";
    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> getRoute(double startLat, double startLng, double endLat, double endLng) {
        String url = String.format("%s%f,%f;%f,%f?overview=false", 
                                   OSRM_BASE_URL, startLng, startLat, endLng, endLat);
        
        try {
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            return response;
        } catch (Exception e) {
            return null;
        }
    }
}
