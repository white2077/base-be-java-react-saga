import {
    createAction,
    createSlice,
    type PayloadAction,
} from "@reduxjs/toolkit";
import { call, fork, put, take } from "redux-saga/effects";
import type {
    ChangePasswordRequest,
    CurrentUser,
    LoginRequest,
} from "../../type";
import { changePassword, login, logout } from "../../utils/apis/auth";
import { updateactionMessageState as updateActionMessageSuccess } from "./actionMessage";

type AuthState = {
    currentUser: null | CurrentUser;
};

const initialState: AuthState = {
    currentUser: null,
};

const SLICE_NAME = "auth";
export const loginAction = createAction(
    `${SLICE_NAME}/loginRequest`,
    (loginRequest: LoginRequest) => ({
        payload: loginRequest,
    })
);

export const changePasswordAction = createAction(
    `${SLICE_NAME}/changePasswordRequest`,
    (changePasswordRequest: ChangePasswordRequest) => ({
        payload: changePasswordRequest,
    })
);

export const logoutAction = createAction(`${SLICE_NAME}/logoutRequest`);

const auth = createSlice({
    name: SLICE_NAME,
    initialState,
    reducers: {
        updateCurrentUserSuccess: (
            state,
            action: PayloadAction<{
                currentUser: CurrentUser | null;
            }>
        ) => ({
            ...state,
            currentUser: action.payload.currentUser,
        }),
    },
});

export default auth.reducer;

const { updateCurrentUserSuccess } = auth.actions;

function* handleLogin(): any {
    while (true) {
        const {
            payload: { username, password },
        } = yield take(loginAction);

        try {
            // update loading => true
            const response = yield call(login, { username, password });

            yield put(
                updateCurrentUserSuccess({
                    currentUser: response,
                })
            );
        } catch (e) {
            yield put(
                updateActionMessageSuccess({
                    actionMessage: {
                        message: "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin đăng nhập.",
                        type: "ERROR",
                    },
                })
            );
        } finally {
            // update loading => false
        }
    }
}

function* handleChangePassword(): any {
    while (true) {
        const {
            payload: { oldPassword, newPassword, confirmNewPassword },
        } = yield take(changePasswordAction);

        try {
            // update loading => true
            yield call(changePassword, {
                oldPassword,
                newPassword,
                confirmNewPassword,
            });

            yield put(
                updateCurrentUserSuccess({
                    currentUser: null,
                })
            );

            yield put(
                updateActionMessageSuccess({
                    actionMessage: {
                        message: "Đổi mật khẩu thành công.",
                        type: "SUCCESS",
                    },
                })
            );
        } catch (e) {
            yield put(
                updateActionMessageSuccess({
                    actionMessage: {
                        message: "Đổi mật khẩu thất bại. Vui lòng thử lại.",
                        type: "ERROR",
                    },
                })
            );
        } finally {
            // update loading => false
        }
    }
}

function* handleLogout(): any {
    while (true) {
        yield take(logoutAction);

        try {
            // update loading => true
            yield call(logout);

            yield put(
                updateCurrentUserSuccess({
                    currentUser: null,
                })
            );

            yield put(
                updateActionMessageSuccess({
                    actionMessage: {
                        message: "Đăng xuất thành công.",
                        type: "SUCCESS",
                    },
                })
            );
        } catch (e) {
            yield put(
                updateActionMessageSuccess({
                    actionMessage: {
                        message: "Đăng xuất thất bại. Vui lòng thử lại.",
                        type: "ERROR",
                    },
                })
            );
        } finally {
            // update loading => false
        }
    }
}

export const authSagas = [
    fork(handleLogin),
    fork(handleLogout),
    fork(handleChangePassword),
];
