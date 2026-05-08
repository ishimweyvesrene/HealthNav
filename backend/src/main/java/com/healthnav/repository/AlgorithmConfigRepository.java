package com.healthnav.repository;

import com.healthnav.model.AlgorithmConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;
import java.util.Optional;

public interface AlgorithmConfigRepository extends JpaRepository<AlgorithmConfig, UUID> {
    Optional<AlgorithmConfig> findFirstByOrderByUpdatedAtDesc();
}
