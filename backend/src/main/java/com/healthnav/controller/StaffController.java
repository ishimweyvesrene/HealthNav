package com.healthnav.controller;

import com.healthnav.model.*;
import com.healthnav.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff")
public class StaffController {

    @Autowired
    private QueueDataRepository queueRepository;

    @Autowired
    private FacilityServiceRepository facilityServiceRepository;

    @Autowired
    private InterruptionReportRepository interruptionRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @PostMapping("/facilities/{facilityId}/queue")
    public ResponseEntity<?> updateQueue(
            @PathVariable UUID facilityId,
            @RequestBody QueueData queueData) {
        
        queueData.setFacilityId(facilityId);
        queueData.setSubmittedAt(LocalDateTime.now());
        // In a real app, set the user ID from the security context
        
        QueueData saved = queueRepository.save(queueData);
        
        logAction("QUEUE_UPDATE", facilityId, "Updated queue for service " + queueData.getServiceId());
        
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/facilities/{facilityId}/services/{serviceId}")
    public ResponseEntity<?> toggleService(
            @PathVariable UUID facilityId,
            @PathVariable UUID serviceId,
            @RequestBody Map<String, Boolean> body) {
        
        var services = facilityServiceRepository.findByFacilityIdAndServiceId(facilityId, serviceId);
        if (services.isEmpty()) return ResponseEntity.notFound().build();
        
        FacilityService fs = services.get(0);
        fs.setIsAvailable(body.get("isAvailable"));
        fs.setUpdatedAt(LocalDateTime.now());
        
        facilityServiceRepository.save(fs);
        
        logAction("SERVICE_TOGGLE", facilityId, "Toggled service " + serviceId + " to " + fs.getIsAvailable());
        
        return ResponseEntity.ok(fs);
    }

    @PostMapping("/facilities/{facilityId}/interruptions")
    public ResponseEntity<?> reportInterruption(
            @PathVariable UUID facilityId,
            @RequestBody InterruptionReport report) {
        
        report.setFacilityId(facilityId);
        report.setCreatedAt(LocalDateTime.now());
        
        InterruptionReport saved = interruptionRepository.save(report);
        
        // Auto-disable the service
        var services = facilityServiceRepository.findByFacilityIdAndServiceId(facilityId, report.getServiceId());
        if (!services.isEmpty()) {
            FacilityService fs = services.get(0);
            fs.setIsAvailable(false);
            fs.setUnavailabilityReason(report.getReason().name());
            facilityServiceRepository.save(fs);
        }
        
        logAction("INTERRUPTION_REPORT", facilityId, "Reported interruption for service " + report.getServiceId());
        
        return ResponseEntity.ok(saved);
    }

    private void logAction(String type, UUID facilityId, String description) {
        AuditLog log = new AuditLog();
        log.setActionType(type);
        log.setFacilityId(facilityId);
        log.setDescription(description);
        log.setCreatedAt(LocalDateTime.now());
        auditLogRepository.save(log);
    }
}
