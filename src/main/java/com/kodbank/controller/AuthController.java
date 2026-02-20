package com.kodbank.controller;

import com.kodbank.entity.KodUser;
import com.kodbank.service.UserService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody KodUser user) {
        try {
            userService.register(user);
            return ResponseEntity.ok(Map.of("message", "Registration successful"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username already exists or invalid data"));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, HttpServletResponse response) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        Optional<String> tokenOpt = userService.login(username, password);
        if (tokenOpt.isPresent()) {
            // Set HTTP-only cookie
            Cookie jwtCookie = new Cookie("jwt", tokenOpt.get());
            jwtCookie.setHttpOnly(true);
            jwtCookie.setSecure(false); // Set to true if using HTTPS
            jwtCookie.setPath("/");
            jwtCookie.setMaxAge(3600); // 1 hour
            response.addCookie(jwtCookie);

            Map<String, String> result = new HashMap<>();
            result.put("redirect", "/userdashboard.html");
            return ResponseEntity.ok(result);
        }

        return ResponseEntity.status(401).body(Map.of("error", "Invalid username or password"));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response) {
        Cookie jwtCookie = new Cookie("jwt", null);
        jwtCookie.setHttpOnly(true);
        jwtCookie.setPath("/");
        jwtCookie.setMaxAge(0);
        response.addCookie(jwtCookie);
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }
}
