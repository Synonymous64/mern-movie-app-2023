import { useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

const PasswordField = (props) => {
    const [visible, setVisible] = useState(false);
    return (
        <TextField
            {...props}
            type={visible ? "text" : "password"}
            slotProps={{
                input: {
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label={visible ? "Hide password" : "Show password"}
                                onClick={() => setVisible((v) => !v)}
                                onMouseDown={(e) => e.preventDefault()}
                                edge="end"
                                size="small"
                            >
                                {visible ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                            </IconButton>
                        </InputAdornment>
                    )
                }
            }}
        />
    );
};

export default PasswordField;
