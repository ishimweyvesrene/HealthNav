package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "interruption_reports")
@Data
public class InterruptionReport {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID facilityId;

    @Column(nullable = false)
    private UUID serviceId;

    @Enumerated(EnumType.STRING)
    private Reason reason;

    @Column(length = 200)
    private String notes;

    private LocalDateTime expectedResumeTime;

    private UUID reportedBy;

    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Reason {
        OVERCAPACITY, TECHNICAL_ISSUE, STAFF_UNAVAILABLE, MAINTENANCE, OTHER
    }
}
