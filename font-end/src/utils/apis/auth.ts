import type { ChangePasswordRequest, LoginRequest } from "../../type";
import api from "../axiosConfig";

export const login = (loginRequest: LoginRequest) =>
    api.post("/auth/login", loginRequest).then((response) => response.data);

export const logout = () =>
    api.post("/auth/logout").then((response) => response.data);

export const changePassword = (changePasswordRequest: ChangePasswordRequest) =>
    api
        .post("/auth/change-password", changePasswordRequest)
        .then((response) => response.data);
