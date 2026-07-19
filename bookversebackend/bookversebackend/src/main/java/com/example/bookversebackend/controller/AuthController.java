package com.example.bookversebackend.controller;

import com.example.bookversebackend.dto.AuthResponse;
import com.example.bookversebackend.dto.LoginRequest;
import com.example.bookversebackend.dto.SignupRequest;
import com.example.bookversebackend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/signup")
    public AuthResponse signup(@RequestBody SignupRequest request) {

        return authService.signup(request);

    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {

        return authService.login(request);

    }

}