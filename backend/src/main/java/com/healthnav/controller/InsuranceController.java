package com.healthnav.controller;

import com.healthnav.model.InsuranceScheme;
import com.healthnav.repository.InsuranceSchemeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/insurance")
public class InsuranceController {

    @Autowired
    private InsuranceSchemeRepository insuranceRepository;

    @GetMapping
    public List<InsuranceScheme> getAllInsurance() {
        return insuranceRepository.findAll();
    }
}
