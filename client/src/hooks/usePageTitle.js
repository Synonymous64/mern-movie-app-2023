import { useEffect } from "react";
import { pageTitle } from "../configs/brand.config";

// Sets the browser tab title while the component is mounted.
const usePageTitle = (title) => {
    useEffect(() => {
        document.title = pageTitle(title);
        return () => { document.title = pageTitle(); };
    }, [title]);
};

export default usePageTitle;
