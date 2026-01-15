import { all } from "redux-saga/effects";
import { authSagas } from "./modules/auth";

const rootSaga = function* () {
    yield all([...authSagas]);
};

export default rootSaga;
