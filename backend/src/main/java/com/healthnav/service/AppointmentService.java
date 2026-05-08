package com.healthnav.service;

import com.healthnav.model.Appointment;
import com.healthnav.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    private final AtomicInteger sequence = new AtomicInteger(1);
    private String lastDateStr = "";

    @Transactional
    public Appointment createAppointment(Appointment appointment) {
        appointment.setReferenceNumber(generateReferenceNumber());
        return appointmentRepository.save(appointment);
    }

    private synchronized String generateReferenceNumber() {
        String dateStr = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        
        if (!dateStr.equals(lastDateStr)) {
            lastDateStr = dateStr;
            sequence.set(1);
        }

        return String.format("HN-%s-%03d", dateStr, sequence.getAndIncrement());
    }
}
