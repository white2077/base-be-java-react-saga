package com.white.backend.authentication.service;

import com.white.backend.authentication.dto.request.UserChangePasswordRequest;
import com.white.backend.authentication.dto.request.UserLoginRequestDto;
import com.white.backend.authentication.dto.response.UserInfoResponse;
import com.white.backend.authentication.entity.User;
import com.white.backend.authentication.error.AuthError;
import com.white.backend.authentication.repository.UserRepository;
import com.white.backend.shared.exception.HttpResponseException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.session.SessionRegistry;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.stereotype.Service;

/**
 * AuthService handles user authentication processes, including verifying login credentials,
 * generating access and refresh tokens, and refreshing access tokens when necessary.
 * <p>
 * This service relies on the {@link UserRepository} to retrieve user data, the {@link PasswordEncoder}
 * <p>
 * Key operations include:
 * <ul>
 *   <li>Authenticating a user with username and password, returning an access and refresh token.</li>
 *   <li>Refreshing access tokens based on a valid refresh token.</li>
 * </ul>
 * Each method logs important steps and outcomes to assist with debugging and monitoring.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;

    private final AuthenticationManager authManager;

    private final PasswordEncoder passwordEncoder;

    /**
     * Authenticates a user based on provided login details and generates access and refresh tokens upon successful verification.
     * <p>
     * This method checks the username in the database, verifies the password to create new authentication,
     * and establishes a security context for the session. It logs the authentication process and returns
     * user information along with tokens if successful.
     * * {@link HttpResponseException} with error code UNAUTHORIZED is thrown.
     *
     * @param userLoginRequestDto DTO containing the user's login credentials, specifically username and password.
     * @return {@link UserInfoResponse} user Info.
     * @throws HttpResponseException if authentication fails due to invalid username or incorrect password.
     */
    public UserInfoResponse authenticated(UserLoginRequestDto userLoginRequestDto, HttpServletRequest request, HttpServletResponse response) {

        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(userLoginRequestDto.username(), userLoginRequestDto.password())
        );

        User user = userRepository.findByUsername(userLoginRequestDto.username())
                .orElseThrow(AuthError.INVALID_USERNAME_OR_PASSWORD::exception);

        SecurityContextHolder.getContext().setAuthentication(auth);

        new HttpSessionSecurityContextRepository().saveContext(SecurityContextHolder.getContext(), request, response);

        log.info("{}, User authenticated: {}", this.getClass().getSimpleName(), userLoginRequestDto.username());

        return UserInfoResponse.builder()
                .username(user.getUsername())
                .name(user.getName())
                .avatar(user.getAvatar())
                .role(user.getRole().toString())
                .email(user.getEmail())
                .build();

    }

    /**
     * Changes the password of an authenticated user.
     * <p>
     * This method verifies the old password provided by the user, and if it matches the current password,
     * updates it to the new password. It logs the password change process for monitoring purposes.
     *
     * @param userChangePasswordRequest DTO containing the old password, new password, and confirmation of the new password.
     * @param authentication            Authentication object representing the currently authenticated user.
     * @throws HttpResponseException if the old password is incorrect or if any error occurs during the process.
     */
    public void changePassword(UserChangePasswordRequest userChangePasswordRequest, Authentication authentication) {

        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(AuthError.INVALID_USERNAME_OR_PASSWORD::exception);

        if (!passwordEncoder.matches(userChangePasswordRequest.oldPassword(), user.getPassword())) {
            throw AuthError.INVALID_OLD_PASSWORD.exception();
        }

        if (!userChangePasswordRequest.confirmNewPassword().equals(userChangePasswordRequest.newPassword())) {
            throw AuthError.INVALID_NEW_PASSWORD.exception();
        }

        user.setPassword(passwordEncoder.encode(userChangePasswordRequest.newPassword()));

        userRepository.save(user);

        logout();

    }

    /**
     * Logs out a user by removing their session information associated with the provided token.
     * <p>
     * This method interacts with the {@link SessionRegistry} to invalidate the session tied to the given token,
     * effectively logging the user out. It logs the logout process for monitoring purposes.
     */
    public void logout() {

        SecurityContextHolder.clearContext();

    }

}
