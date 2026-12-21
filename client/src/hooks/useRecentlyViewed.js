import { useEffect, useState } from "react";
import { getRecentlyViewed, RECENT_EVENT } from "../utils/recentlyViewed";

const useRecentlyViewed = () => {
    const [list, setList] = useState(getRecentlyViewed);

    useEffect(() => {
        const sync = () => setList(getRecentlyViewed());
        window.addEventListener(RECENT_EVENT, sync);
        window.addEventListener("storage", sync); // other tabs
        return () => {
            window.removeEventListener(RECENT_EVENT, sync);
            window.removeEventListener("storage", sync);
        };
    }, []);

    return list;
};

export default useRecentlyViewed;
