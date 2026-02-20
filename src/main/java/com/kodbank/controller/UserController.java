package com.kodbank.controller;

import com.kodbank.entity.KodUser;
import com.kodbank.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(Map.of(
            "username", username,
            "message", "Welcome to Kodbank Dashboard"
        ));
    }

    @GetMapping("/balance")
    public ResponseEntity<?> getBalance() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Optional<KodUser> userOpt = userService.findByUsername(username);
        
        if (userOpt.isPresent()) {
            return ResponseEntity.ok(Map.of("balance", userOpt.get().getBalance()));
        }
        
        return ResponseEntity.status(404).body(Map.of("error", "User not found"));
    }
}
