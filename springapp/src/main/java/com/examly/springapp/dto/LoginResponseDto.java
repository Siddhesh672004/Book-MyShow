package com.examly.springapp.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// what we send back after a successful login
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class LoginResponseDto {
    private Integer userId;
    private String username;
    private String userRole;
    private String jwtToken;
}
