package com.medilink.service;

import com.medilink.entity.User;

import java.util.Optional;

public interface UserService {
    Optional<User> findByEmail(String email);
    Boolean existsByEmail(String email);
    User save(User user);
}
