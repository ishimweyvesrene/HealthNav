package com.healthnav.repository;

import com.healthnav.model.InterruptionReport;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface InterruptionReportRepository extends JpaRepository<InterruptionReport, UUID> {
    List<InterruptionReport> findByFacilityId(UUID facilityId);
}
