package com.examly.springapp.service.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.LoginRequestDto;
import com.examly.springapp.dto.LoginResponseDto;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.UserRepo;
import com.examly.springapp.service.UserService;
import com.examly.springapp.util.JwtUtility;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtility jwtUtility;

    @Override
    public User registerUser(User user) {
        if (userRepo.existsByEmail(user.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }
        if (userRepo.existsByUsername(user.getUsername())) {
            throw new IllegalArgumentException("Username is already taken");
        }
        if (userRepo.existsByMobileNumber(user.getMobileNumber())) {
            throw new IllegalArgumentException("Mobile number is already registered");
        }
        if (user.getMobileNumber() == null || user.getMobileNumber().length() != 10) {
            throw new IllegalArgumentException("Mobile number must be 10 digits");
        }
        // save the hashed password, not the real one
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepo.save(user);
    }

    @Override
    public List<User> getAllUser() {
        return userRepo.findAll();
    }

    @Override
    public LoginResponseDto loginUser(LoginRequestDto loginRequest) {
        // spring security checks email + password (CustomUserDetailService + BCrypt)
        // wrong details -> BadCredentialsException -> GlobalExceptionHandler sends 401
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        User user = userRepo.findByEmail(loginRequest.getEmail()).get();
        String token = jwtUtility.generateToken(user.getEmail());
        return new LoginResponseDto(user.getUserId(), user.getUsername(), user.getUserRole(), token);
    }
}
