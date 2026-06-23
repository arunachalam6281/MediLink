package com.medilink.service;

import com.medilink.dto.AuthResponseDto;
import com.medilink.dto.LoginDto;
import com.medilink.dto.RegisterDto;

public interface AuthService {
    AuthResponseDto register(RegisterDto registerDto);
    AuthResponseDto login(LoginDto loginDto);
}
