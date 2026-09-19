package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.dto.LoginRequestDto;
import com.examly.springapp.dto.LoginResponseDto;
import com.examly.springapp.entity.User;

public interface UserService {

    User registerUser(User user);

    List<User> getAllUser();

    LoginResponseDto loginUser(LoginRequestDto loginRequest);
}
