import { IconButton, Tooltip } from "@mui/material";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import { toast } from "react-toastify";

// Uses the native share sheet where available (mobile), otherwise copies the link.
const ShareButton = ({ title, text }) => {
    const onShare = async () => {
        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({ title, text, url });
            } catch {
                // user dismissed the share sheet
            }
            return;
        }
        try {
            await navigator.clipboard.writeText(url);
            toast.success("Link copied to clipboard");
        } catch {
            toast.error("Couldn't copy the link");
        }
    };

    return (
        <Tooltip title="Share">
            <IconButton
                onClick={onShare}
                aria-label="Share"
                sx={{ border: 1, borderColor: "divider", width: 48, height: 48 }}
            >
                <ShareRoundedIcon />
            </IconButton>
        </Tooltip>
    );
};

export default ShareButton;
