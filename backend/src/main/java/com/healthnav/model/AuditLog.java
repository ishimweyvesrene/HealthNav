package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "audit_logs")
@Data
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String actionType;

    private UUID performedBy;
    private UUID facilityId;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String ipAddress;

    private LocalDateTime createdAt = LocalDateTime.now();
}
