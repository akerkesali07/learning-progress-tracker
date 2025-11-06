package com.example.studentportal.controller;

import com.example.studentportal.model.User;
import com.example.studentportal.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();
        Optional<User> existing = userRepository.findByEmail(user.getEmail());
        if (existing.isPresent()) {
            response.put("success", false);
            response.put("message", "Бұл email тіркелген");
            return response;
        }
        User saved = userRepository.save(user);
        response.put("success", true);
        response.put("userId", saved.getId());
        return response;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String password = loginData.get("password");

        Map<String, Object> response = new HashMap<>();
        Optional<User> found = userRepository.findByEmail(email);
        if (found.isEmpty() || !found.get().getPassword().equals(password)) {
            response.put("success", false);
            response.put("message", "Қате email немесе пароль");
            return response;
        }

        response.put("success", true);
        response.put("userId", found.get().getId());
        response.put("role", found.get().getRole());
        return response;
    }
}
