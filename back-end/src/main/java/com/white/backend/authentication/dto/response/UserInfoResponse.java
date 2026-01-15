package com.white.backend.authentication.dto.response;

import lombok.Builder;

@Builder
public record UserInfoResponse(
        String username,
        String email,
        String name,
        String avatar,
        String role
) {
}
