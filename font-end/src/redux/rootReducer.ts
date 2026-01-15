import { combineReducers } from "redux";
import auth from "./modules/auth";
import actionMessage from "./modules/actionMessage";

const rootReducer = combineReducers({
    actionMessage,
    auth
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
