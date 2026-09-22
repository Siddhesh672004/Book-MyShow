package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.dto.LoginRequestDto;
import com.examly.springapp.dto.LoginResponseDto;
import com.examly.springapp.entity.User;
import com.examly.springapp.service.UserService;

@RestController
public class UserController {

    private UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/api/user/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        User savedUser = userService.registerUser(user);
        return ResponseEntity.status(201).body(savedUser);
    }

    // returns userId, username, role and the jwt token
    @PostMapping("/api/user/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequestDto loginRequest) {
        LoginResponseDto response = userService.loginUser(loginRequest);
        return ResponseEntity.status(200).body(response);
    }

    @GetMapping("/api/user")
    public ResponseEntity<?> getAllUser() {
        return ResponseEntity.status(200).body(userService.getAllUser());
    }
}
