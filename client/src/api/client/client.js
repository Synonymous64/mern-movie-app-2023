import axios from "axios";

export const TOKEN_KEY = "actkn";

const baseURL = import.meta.env.VITE_API_URL || "/api/v1";

const createClient = ({ withAuth }) => {
    const instance = axios.create({
        baseURL,
        timeout: 20_000,
        headers: { "Content-Type": "application/json" }
    });

    if (withAuth) {
        instance.interceptors.request.use((config) => {
            const token = localStorage.getItem(TOKEN_KEY);
            if (token) config.headers.Authorization = `Bearer ${token}`;
            return config;
        });
    }

    instance.interceptors.response.use(
        (response) => response?.data ?? response,
        (err) => {
            // Normalise every failure to { status, message } so callers can show err.message.
            throw err.response?.data?.message
                ? err.response.data
                : {
                    status: err.response?.status ?? 0,
                    message: err.response
                        ? "Something went wrong. Please try again."
                        : "Can't reach the server. Check your connection and try again."
                };
        }
    );

    return instance;
};

export const publicClient = createClient({ withAuth: false });
// Sends the token when present: used for endpoints that personalise their
// response (e.g. media detail favourite state) as well as protected ones.
export const privateClient = createClient({ withAuth: true });

// Wraps a request so callers get { response } or { err } and never need try/catch.
export const request = async (promise) => {
    try {
        return { response: await promise };
    } catch (err) {
        return { err };
    }
};
