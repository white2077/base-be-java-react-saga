import {
    createAction,
    createSlice,
    type PayloadAction,
} from "@reduxjs/toolkit";
import type { ActionMessage } from "../../type";

type AcctionMessageState = {
    actionMessage: null | ActionMessage;
};

const initialState: AcctionMessageState = {
    actionMessage: null,
};

const SLICE_NAME = "actionMessage";
export const updateMessage = createAction(
    `${SLICE_NAME}/updateMessage`,
    (actionMessage: ActionMessage) => ({
        payload: actionMessage,
    })
);

export const clearMessage = createAction(`${SLICE_NAME}/clearMessage`);

const actionMessage = createSlice({
    name: SLICE_NAME,
    initialState,
    reducers: {
        updateActionMessageSuccess: (
            state,
            action: PayloadAction<{
                actionMessage: ActionMessage;
            }>
        ) => ({
            ...state,
            actionMessage: action.payload.actionMessage,
        }),
        clearWhenUpdateMessageSuccess: (state) => ({
            ...state,
            actionMessage: null,
        }),
    },
});

export default actionMessage.reducer;

const {} = actionMessage.actions;

export const {
    updateActionMessageSuccess: updateactionMessageState,
    clearWhenUpdateMessageSuccess,
} = actionMessage.actions;
