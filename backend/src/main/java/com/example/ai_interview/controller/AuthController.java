package com.example.ai_interview.controller;

import com.example.ai_interview.model.User;
import com.example.ai_interview.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // REGISTER
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        Optional<User> existing = userRepository.findByEmail(user.getEmail());

        if (existing.isPresent()) {
            return "User already exists";
        }

        userRepository.save(user);
        return "Registered successfully";
    }

    // LOGIN
    @PostMapping("/login")
    public User login(@RequestBody User user) {

        User dbUser = userRepository.findByEmail(user.getEmail())
                .orElse(null);

        if (dbUser == null) {
            throw new RuntimeException("User not found");
        }

        if (!dbUser.getPassword().equals(user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return dbUser; // returns role also
    }
}