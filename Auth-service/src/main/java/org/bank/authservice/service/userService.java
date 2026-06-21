package org.bank.authservice.service;


import lombok.extern.slf4j.Slf4j;
import org.bank.authservice.Dto.LoginResponse;
import org.bank.authservice.Dto.userDto;
import org.bank.authservice.Entity.User;
import org.bank.authservice.Feign.NotificationServiceClient;
import org.bank.authservice.repo.userRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Slf4j
@Service
public class userService {

    @Autowired
    private userRepo repo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private NotificationServiceClient notificationClient;

    public String register(userDto req){

        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setRole(req.getRole());
        user.setNic(req.getNic());

        repo.save(user);

        try {
            notificationClient.send(Map.of(
                "subject", "Welcome to the Banking System",
                "message", "Hello " + req.getName() + ", your account has been registered successfully.\n"
                         + "Email: " + req.getEmail() + "\nPassword: " + req.getPassword() + "\nRole: " + req.getRole(),
                "recipientName", req.getName(),
                "recipientEmail", req.getEmail()
            ));
            log.info("Registration notification sent for: {}", req.getEmail());
        } catch (Exception e) {
            log.error("Registration notification failed for {}: {}", req.getEmail(), e.getMessage());
        }

        return "User Registered";
    }

    public LoginResponse login(userDto req){
        User user = repo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return new LoginResponse(user.getID(), user.getName(), user.getEmail(), user.getRole(), "Login successful");
    }
}
