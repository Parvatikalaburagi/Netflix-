package com.kodbank.service;

import com.kodbank.entity.KodUser;
import com.kodbank.entity.UserToken;
import com.kodbank.repository.KodUserRepository;
import com.kodbank.repository.UserTokenRepository;
import com.kodbank.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private KodUserRepository userRepository;

    @Autowired
    private UserTokenRepository tokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public KodUser register(KodUser user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setBalance(100000.0);
        user.setRole("Customer");
        return userRepository.save(user);
    }

    public Optional<String> login(String username, String password) {
        Optional<KodUser> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            KodUser user = userOpt.get();
            if (passwordEncoder.matches(password, user.getPassword())) {
                String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
                
                // Store token in UserToken table
                UserToken userToken = new UserToken();
                userToken.setToken(token);
                userToken.setUser(user);
                userToken.setExpiry(LocalDateTime.now().plusHours(1)); // Match JWT expiry
                
                // Delete old tokens for this user (simple cleanup)
                cleanupOldTokens(user);
                tokenRepository.save(userToken);
                
                return Optional.of(token);
            }
        }
        return Optional.empty();
    }

    @Transactional
    public void cleanupOldTokens(KodUser user) {
        tokenRepository.deleteByUser(user);
    }

    public Optional<KodUser> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
}
