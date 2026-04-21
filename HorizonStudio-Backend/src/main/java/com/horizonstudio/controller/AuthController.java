package com.horizonstudio.controller;

import com.horizonstudio.config.JwtUtil;
import com.horizonstudio.dto.ApiResponse;
import com.horizonstudio.dto.AuthDTO;
import jakarta.validation.Valid;
import com.horizonstudio.model.AdminUser;
import com.horizonstudio.repository.AdminUserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final JwtUtil jwtUtil;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(JwtUtil jwtUtil, AdminUserRepository adminUserRepository, PasswordEncoder passwordEncoder) {
        this.jwtUtil = jwtUtil;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * POST /api/auth/login
     * Body: { "username": "admin", "password": "horizon2024" }
     * Returns JWT token on success.
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthDTO.LoginResponse>> login(
            @Valid @RequestBody AuthDTO.LoginRequest request) {

        Optional<AdminUser> adminUserOpt = adminUserRepository.findByUsername(request.getUsername());

        if (adminUserOpt.isEmpty() || !passwordEncoder.matches(request.getPassword(), adminUserOpt.get().getPassword())) {
            return ResponseEntity.status(401)
                    .body(ApiResponse.error("Invalid username or password"));
        }

        String token = jwtUtil.generateToken(request.getUsername());

        return ResponseEntity.ok(ApiResponse.success(
                "Login successful",
                new AuthDTO.LoginResponse(token, request.getUsername(), "Welcome back!")
        ));
    }

    /**
     * GET /api/auth/me  (protected - verify token is valid)
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<String>> me(
            org.springframework.security.core.Authentication auth) {
        return ResponseEntity.ok(ApiResponse.success(
                "Authenticated as: " + auth.getName()
        ));
    }
}
