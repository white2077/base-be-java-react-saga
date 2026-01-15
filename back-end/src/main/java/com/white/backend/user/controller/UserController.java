package com.white.backend.user.controller;

import com.white.backend.authentication.dto.response.UserInfoResponse;
import com.white.backend.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public UserInfoResponse me(Authentication authentication) {

        return userService.getUserInfo(authentication.getName());

    }

}
