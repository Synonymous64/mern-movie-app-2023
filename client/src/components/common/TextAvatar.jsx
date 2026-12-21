import { Avatar } from "@mui/material";

const stringToColor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i += 1) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return `hsl(${Math.abs(hash) % 360}, 62%, 48%)`;
};

const initials = (text) => text
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "?";

const TextAvatar = ({ text = "", size = 40 }) => (
    <Avatar sx={{
        backgroundColor: stringToColor(text || "?"),
        color: "#fff",
        width: size,
        height: size,
        fontSize: size * 0.4,
        fontWeight: 700
    }}>
        {initials(text)}
    </Avatar>
);

export default TextAvatar;
