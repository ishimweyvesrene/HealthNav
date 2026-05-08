package com.healthnav.repository;

import com.healthnav.model.FacilityService;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;
import java.util.List;

public interface FacilityServiceRepository extends JpaRepository<FacilityService, UUID> {
    List<FacilityService> findByFacilityId(UUID facilityId);
    List<FacilityService> findByFacilityIdAndServiceId(UUID facilityId, UUID serviceId);
}
