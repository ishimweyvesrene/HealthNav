package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "facility_services")
@Data
public class FacilityService {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private UUID facilityId;
    private UUID serviceId;

    private Boolean isAvailable = true;
    private String unavailabilityReason;
    private LocalDateTime expectedResumeTime;
    private UUID updatedBy;
    private LocalDateTime updatedAt = LocalDateTime.now();
}
