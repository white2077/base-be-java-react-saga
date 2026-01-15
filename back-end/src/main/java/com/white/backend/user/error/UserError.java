package com.white.backend.user.error;

import com.white.backend.shared.base.Error;
import org.springframework.http.HttpStatus;

public enum UserError implements Error {

    USER_NOT_FOUND(HttpStatus.NOT_FOUND, "User not found");

    UserError(HttpStatus code, String message) {

        this.code = code;

        this.message = message;

    }

    public final HttpStatus code;

    public final String message;

    @Override
    public HttpStatus getCode() {

        return code;

    }

    @Override
    public String getMessage() {

        return message;

    }
}
