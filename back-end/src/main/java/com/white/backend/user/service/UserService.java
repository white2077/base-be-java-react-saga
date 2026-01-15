package com.white.backend.user.service;

import com.white.backend.authentication.dto.response.UserInfoResponse;
import com.white.backend.authentication.repository.UserRepository;
import com.white.backend.shared.exception.HttpResponseException;
import com.white.backend.user.error.UserError;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public UserInfoResponse getUserInfo(String username) {

        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new HttpResponseException(UserError.USER_NOT_FOUND));

        return new UserInfoResponse(
                user.getUsername(),
                user.getEmail(),
                user.getName(),
                user.getAvatar(),
                user.getRole().name()
        );

    }

}
