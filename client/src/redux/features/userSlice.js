import { createSlice } from "@reduxjs/toolkit";
import { TOKEN_KEY } from "../../api/client/client";

const sameMedia = (a, b) =>
    String(a.mediaId) === String(b.mediaId) && (!a.mediaType || !b.mediaType || a.mediaType === b.mediaType);

export const userSlice = createSlice({
    name: "User",
    initialState: {
        user: null,
        // false until the saved token has been checked, so protected pages
        // don't flash the sign-in prompt on refresh.
        authChecked: !localStorage.getItem(TOKEN_KEY),
        listFavorites: []
    },
    reducers: {
        setUser: (state, action) => {
            if (action.payload === null) {
                localStorage.removeItem(TOKEN_KEY);
            } else if (action.payload.token) {
                localStorage.setItem(TOKEN_KEY, action.payload.token);
            }

            if (action.payload) {
                // eslint-disable-next-line no-unused-vars
                const { token, ...user } = action.payload;
                state.user = user;
            } else {
                state.user = null;
            }
            state.authChecked = true;
        },
        setAuthChecked: (state) => {
            state.authChecked = true;
        },
        setListFavorites: (state, action) => {
            state.listFavorites = action.payload;
        },
        removeFavorite: (state, action) => {
            state.listFavorites = state.listFavorites.filter((e) => !sameMedia(e, action.payload));
        },
        addFavorite: (state, action) => {
            state.listFavorites = [
                action.payload,
                ...state.listFavorites.filter((e) => !sameMedia(e, action.payload))
            ];
        }
    }
});

export const { setUser, setAuthChecked, setListFavorites, addFavorite, removeFavorite } = userSlice.actions;

export default userSlice.reducer;
