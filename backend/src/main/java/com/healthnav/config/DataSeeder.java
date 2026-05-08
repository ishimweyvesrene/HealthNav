package com.healthnav.config;

import com.healthnav.model.*;
import com.healthnav.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.UUID;

@Configuration
public class DataSeeder {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    CommandLineRunner initDatabase(
            UserRepository userRepository,
            FacilityRepository facilityRepository,
            ServiceRepository serviceRepository,
            InsuranceSchemeRepository insuranceRepository,
            AlgorithmConfigRepository configRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                // Seed Admin
                User admin = new User();
                admin.setEmail("admin@healthnav.rw");
                admin.setPasswordHash(passwordEncoder().encode("Admin@123"));
                admin.setRole(User.Role.ADMIN);
                userRepository.save(admin);

                // Seed Insurance
                InsuranceScheme rssb = new InsuranceScheme();
                rssb.setName("RSSB");
                rssb.setCode("RSSB");
                insuranceRepository.save(rssb);

                // Seed Services
                Service emergency = new Service();
                emergency.setName("Emergency");
                emergency.setCategory("Urgent Care");
                emergency.setIconName("medical-cross");
                serviceRepository.save(emergency);

                // Seed a Facility
                Facility kigaliHosp = new Facility();
                kigaliHosp.setName("Kigali Central Hospital");
                kigaliHosp.setLevel(Facility.FacilityLevel.LEVEL_IV);
                kigaliHosp.setAddress("KN 3 Rd, Kigali");
                kigaliHosp.setDistrict("Nyarugenge");
                kigaliHosp.setLatitude(new BigDecimal("-1.9441"));
                kigaliHosp.setLongitude(new BigDecimal("30.0619"));
                facilityRepository.save(kigaliHosp);

                // Seed Default Algorithm Config
                AlgorithmConfig config = new AlgorithmConfig();
                configRepository.save(config);

                System.out.println("Database seeded successfully.");
            }
        };
    }
}
