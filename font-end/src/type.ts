export type CurrentUser = {
    username: string;
    name: string;
    email: string;
    role: string;
    avatar: string;
};

export type ActionMessage = {
    message: string;
    type: "SUCCESS" | "ERROR" | "INFO" | "WARNING";
};

export type ProtectedRouteProps = {
    allowedRoles: string[];
};

export type ChangePasswordRequest = {
    oldPassword: string;
    newPassword: string;
    confirmNewPassword: string;
};

export type LoginRequest = {
    username: string;
    password: string;
};
