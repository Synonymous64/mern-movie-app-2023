// "Recently viewed" titles, stored in this browser only.
const KEY = "recentlyViewed";
const MAX = 20;
export const RECENT_EVENT = "recently-viewed-change";

export const getRecentlyViewed = () => {
    try {
        const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
};

const save = (list) => {
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(RECENT_EVENT));
};

export const addRecentlyViewed = (media, mediaType) => {
    const entry = {
        id: media.id,
        media_type: mediaType,
        title: media.title,
        name: media.name,
        poster_path: media.poster_path,
        vote_average: media.vote_average,
        release_date: media.release_date,
        first_air_date: media.first_air_date
    };
    const rest = getRecentlyViewed().filter((m) => !(m.id === entry.id && m.media_type === mediaType));
    save([entry, ...rest].slice(0, MAX));
};

export const clearRecentlyViewed = () => save([]);
