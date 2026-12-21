import { configureStore } from "@reduxjs/toolkit";
import appStateSlice from "./features/appStateSlice";
import authModalSlice from "./features/authModalSlice";
import globalLoadingSlice from "./features/globalLoadingSlice";
import themeModeSlice, { THEME_KEY } from "./features/themeModeSlice";
import userSlice from "./features/userSlice";

const store = configureStore({
    reducer: {
        user: userSlice,
        themeMode: themeModeSlice,
        authModal: authModalSlice,
        globalLoading: globalLoadingSlice,
        appState: appStateSlice
    }
});

// Persist the theme choice across visits.
let lastTheme = store.getState().themeMode.themeMode;
store.subscribe(() => {
    const { themeMode } = store.getState().themeMode;
    if (themeMode !== lastTheme) {
        lastTheme = themeMode;
        localStorage.setItem(THEME_KEY, themeMode);
    }
});

export default store;
