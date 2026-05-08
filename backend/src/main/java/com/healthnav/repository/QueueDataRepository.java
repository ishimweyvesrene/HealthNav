package com.healthnav.repository;

import com.healthnav.model.QueueData;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;
import java.util.Optional;

public interface QueueDataRepository extends JpaRepository<QueueData, UUID> {
    Optional<QueueData> findTopByFacilityIdAndServiceIdOrderBySubmittedAtDesc(UUID facilityId, UUID serviceId);
}
