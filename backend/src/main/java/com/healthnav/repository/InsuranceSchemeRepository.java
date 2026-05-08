package com.healthnav.repository;

import com.healthnav.model.InsuranceScheme;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface InsuranceSchemeRepository extends JpaRepository<InsuranceScheme, UUID> {
}
