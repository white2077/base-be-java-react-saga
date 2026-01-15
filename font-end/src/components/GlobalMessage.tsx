import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { clearWhenUpdateMessageSuccess } from "../redux/modules/actionMessage";
import type { RootState } from "../redux/rootReducer";


const useStateProps = () => {
    const actionMessage = useSelector(
        (state: RootState) => state.actionMessage
    );

    return { actionMessage: actionMessage.actionMessage };
};

const userDispatchProps = () => {
    const dispatch = useDispatch();
    const clearMessage = () => dispatch(clearWhenUpdateMessageSuccess());

    return { clearMessage };
};

export const GlobalMessage = () => {
    const { actionMessage } = useStateProps();

    const { clearMessage } = userDispatchProps();

    useEffect(() => {
        if (!actionMessage) return;

        switch (actionMessage.type) {
            case "SUCCESS":
                toast.success(actionMessage.message);
                break;

            case "ERROR":
                toast.error(actionMessage.message);
                break;

            case "INFO":
                toast.info(actionMessage.message);
                break;

            case "WARNING":
                toast.warn(actionMessage.message);
                break;
        }

        clearMessage();
    }, [actionMessage, clearMessage]);

    return <ToastContainer position="top-right" autoClose={3000} />;
};
