package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    private Role role;

    private UUID facilityId;

    private Integer failedAttempts = 0;

    private LocalDateTime lockedUntil;

    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Role {
        PATIENT, STAFF, ADMIN
    }
}
