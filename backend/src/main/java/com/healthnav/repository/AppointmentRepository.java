package com.healthnav.repository;

import com.healthnav.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {
    Optional<Appointment> findByReferenceNumber(String referenceNumber);
}
