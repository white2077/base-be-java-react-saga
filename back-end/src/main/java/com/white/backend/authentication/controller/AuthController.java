package com.white.backend.authentication.controller;

import com.white.backend.authentication.dto.request.UserChangePasswordRequest;
import com.white.backend.authentication.dto.request.UserLoginRequestDto;
import com.white.backend.authentication.dto.response.UserInfoResponse;
import com.white.backend.authentication.service.AuthService;
import com.white.backend.authentication.service.GoogleOauth2Service;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication - API", description = "All operations related to authentication")
public class AuthController {

    private final AuthService authService;

    private final GoogleOauth2Service googleOauth2Service;

    @PostMapping("/login")
    @Operation(
            summary = "User Login Endpoint",
            description = "Authenticates a user with their username and password. " +
                    "Returns session upon successful authentication.")
    public UserInfoResponse login(@RequestBody UserLoginRequestDto userLoginRequestDto, HttpServletRequest request, HttpServletResponse response) {

        return authService.authenticated(userLoginRequestDto, request, response);

    }

    @GetMapping("/login/oauth2/callback")
    @Operation(
            summary = "OAuth2 Callback Endpoint",
            description = "Receives the OAuth2 authorization code from the OAuth2 provider. " +
                    "This code is used to obtain session from the OAuth2 provider.")
    public UserInfoResponse oauth2Callback(@RequestParam String code) {

        return googleOauth2Service.createTokenFromGoogleUser(code);

    }

    @PostMapping("/logout")
    @Operation(
            summary = "User Logout Endpoint",
            description = "Logs out the user by invalidating their current session and tokens.")
    public void logout() {

        authService.logout();

    }

    @PostMapping("/change-password")
    @Operation(
            summary = "Change Password Endpoint",
            description = "Allows an authenticated user to change their password by providing the old password, " +
                    "new password, and confirmation of the new password.")
    public void changePassword(@RequestBody UserChangePasswordRequest userChangePasswordRequest, Authentication authentication) {

        authService.changePassword(userChangePasswordRequest, authentication);

    }

}
