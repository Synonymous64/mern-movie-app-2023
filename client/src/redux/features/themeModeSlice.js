import { createSlice } from "@reduxjs/toolkit";

export const THEME_KEY = "themeMode";

const getInitialMode = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

export const themeModeSlice = createSlice({
    name: "ThemeMode",
    initialState: { themeMode: getInitialMode() },
    reducers: {
        setThemeMode: (state, action) => {
            state.themeMode = action.payload;
        },
        toggleThemeMode: (state) => {
            state.themeMode = state.themeMode === "dark" ? "light" : "dark";
        }
    }
});

export const { setThemeMode, toggleThemeMode } = themeModeSlice.actions;
export default themeModeSlice.reducer;
