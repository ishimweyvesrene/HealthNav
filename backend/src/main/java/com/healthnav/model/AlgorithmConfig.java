package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "algorithm_config")
@Data
public class AlgorithmConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(precision = 3, scale = 2)
    private BigDecimal weightDistance = new BigDecimal("0.30");

    @Column(precision = 3, scale = 2)
    private BigDecimal weightWaitingTime = new BigDecimal("0.30");

    @Column(precision = 3, scale = 2)
    private BigDecimal weightAvailability = new BigDecimal("0.30");

    @Column(precision = 3, scale = 2)
    private BigDecimal weightInsurance = new BigDecimal("0.10");

    private UUID updatedBy;
    private LocalDateTime updatedAt = LocalDateTime.now();
}
