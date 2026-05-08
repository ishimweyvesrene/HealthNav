package com.healthnav.service;

import com.healthnav.model.User;
import com.healthnav.repository.UserRepository;
import com.healthnav.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @Transactional
    public Map<String, Object> login(String email, String password) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        
        if (userOpt.isEmpty()) {
            throw new RuntimeException("Invalid email or password");
        }

        User user = userOpt.get();

        // Check for lockout
        if (user.getLockedUntil() != null && user.getLockedUntil().isAfter(LocalDateTime.now())) {
            throw new RuntimeException("Account is locked. Try again later.");
        }

        if (passwordEncoder.matches(password, user.getPasswordHash())) {
            // Success: Reset attempts
            user.setFailedAttempts(0);
            user.setLockedUntil(null);
            userRepository.save(user);

            String token = jwtUtils.generateToken(user.getEmail(), user.getRole().name(), user.getFacilityId());
            
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("role", user.getRole());
            response.put("facilityId", user.getFacilityId());
            return response;
        } else {
            // Failure: Increment attempts
            int attempts = user.getFailedAttempts() + 1;
            user.setFailedAttempts(attempts);
            
            if (attempts >= 5) {
                user.setLockedUntil(LocalDateTime.now().plusMinutes(15));
            }
            
            userRepository.save(user);
            throw new RuntimeException("Invalid email or password");
        }
    }
}
