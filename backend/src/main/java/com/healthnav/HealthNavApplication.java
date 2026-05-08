package com.healthnav;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class HealthNavApplication {
    public static void main(String[] args) {
        SpringApplication.run(HealthNavApplication.class, args);
    }
}
