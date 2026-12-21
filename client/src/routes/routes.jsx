import { lazy } from "react";
import ProtectedPage from "../components/common/ProtectedPage";

const HomePage = lazy(() => import("../pages/HomePage"));
const MediaList = lazy(() => import("../pages/MediaList"));
const MediaDetail = lazy(() => import("../pages/MediaDetail"));
const MediaSearch = lazy(() => import("../pages/MediaSearch"));
const PersonDetail = lazy(() => import("../pages/PersonDetail"));
const FavoriteList = lazy(() => import("../pages/FavoriteList"));
const ReviewList = lazy(() => import("../pages/ReviewList"));
const PasswordUpdate = lazy(() => import("../pages/PasswordUpdate"));
const NotFound = lazy(() => import("../pages/NotFound"));

export const routesGen = {
    home: "/",
    mediaList: (type, category) => `/${type}${category ? `?category=${category}` : ""}`,
    mediaDetail: (type, id) => `/${type}/${id}`,
    mediaSearch: "/search",
    person: (id) => `/person/${id}`,
    favoriteList: "/favorites",
    reviewList: "/reviews",
    passwordUpdate: "/password-update"
};

const routes = [
    { index: true, element: <HomePage />, state: "home" },
    { path: "/person/:personId", element: <PersonDetail />, state: "person.detail" },
    { path: "/search", element: <MediaSearch />, state: "search" },
    {
        path: "/password-update",
        element: <ProtectedPage><PasswordUpdate /></ProtectedPage>,
        state: "password.update"
    },
    {
        path: "/favorites",
        element: <ProtectedPage><FavoriteList /></ProtectedPage>,
        state: "favorites"
    },
    {
        path: "/reviews",
        element: <ProtectedPage><ReviewList /></ProtectedPage>,
        state: "reviews"
    },
    { path: "/:mediaType", element: <MediaList /> },
    { path: "/:mediaType/:mediaId", element: <MediaDetail /> },
    { path: "*", element: <NotFound />, state: "notfound" }
];

export default routes;
