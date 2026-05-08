package com.healthnav.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "queue_data")
@Data
public class QueueData {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID facilityId;

    @Column(nullable = false)
    private UUID serviceId;

    private Integer patientsWaiting = 0;

    @Column(nullable = false)
    private BigDecimal avgConsultationTime;

    private LocalDateTime submittedAt = LocalDateTime.now();

    private UUID submittedBy;

    private Boolean isStale = false;

    // Generated field logic would be handled in the service layer or a @Transient field
    public BigDecimal getEstimatedWaitMinutes() {
        if (patientsWaiting == null || avgConsultationTime == null) return BigDecimal.ZERO;
        return avgConsultationTime.multiply(new BigDecimal(patientsWaiting));
    }
}
