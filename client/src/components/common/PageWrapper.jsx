import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAppState } from "../../redux/features/appStateSlice";

// Tells the nav which section is active.
const PageWrapper = ({ state, children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setAppState(state));
    }, [state, dispatch]);

    return children;
};

export default PageWrapper;
