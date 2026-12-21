// Single source of truth for the app's name and copy. Change it here.
const brand = {
    name: "CineVerse",
    // The logo renders the second part in the accent color.
    nameParts: ["Cine", "Verse"],
    tagline: "Your universe of movies & TV",
    description: "Discover trending movies and TV series, watch trailers, find where to stream, keep a list of favorites and share your reviews."
};

export const pageTitle = (title) => (title ? `${title} · ${brand.name}` : `${brand.name} · ${brand.tagline}`);

export default brand;
