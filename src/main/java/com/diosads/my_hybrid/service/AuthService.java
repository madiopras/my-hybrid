package com.diosads.my_hybrid.service;

import com.diosads.my_hybrid.dto.LoginRequest;
import com.diosads.my_hybrid.dto.RegisterRequest;
import com.diosads.my_hybrid.entity.User;
import com.diosads.my_hybrid.repository.UserRepository;
import com.diosads.my_hybrid.security.JwtUtils;
import com.diosads.my_hybrid.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    public UserPrincipal authenticateUser(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsernameOrEmail(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        return (UserPrincipal) authentication.getPrincipal();
    }

    public User registerUser(RegisterRequest registerRequest) {
        // Cek apakah username sudah ada
        if (userRepository.existsByUsername(registerRequest.getUsername())) {
            throw new RuntimeException("Username sudah digunakan!");
        }

        // Cek apakah email sudah ada
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("Email sudah digunakan!");
        }

        // Buat user baru
        User user = new User(
                registerRequest.getUsername(),
                registerRequest.getEmail(),
                passwordEncoder.encode(registerRequest.getPassword()),
                registerRequest.getFirstName(),
                registerRequest.getLastName()
        );

        return userRepository.save(user);
    }

    public String generateJwtToken(UserPrincipal userPrincipal) {
        return jwtUtils.generateJwtToken(
                new UsernamePasswordAuthenticationToken(userPrincipal, null, userPrincipal.getAuthorities())
        );
    }

    public boolean isUsernameAvailable(String username) {
        return !userRepository.existsByUsername(username);
    }

    public boolean isEmailAvailable(String email) {
        return !userRepository.existsByEmail(email);
    }
}
