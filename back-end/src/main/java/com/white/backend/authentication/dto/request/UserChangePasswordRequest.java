package com.white.backend.authentication.dto.request;

import jakarta.validation.constraints.NotNull;

public record UserChangePasswordRequest(

        @NotNull
        String oldPassword,

        @NotNull
        String newPassword,

        @NotNull
        String confirmNewPassword

) {
}
