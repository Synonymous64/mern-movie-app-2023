import { useState } from "react";
import { Alert, Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import * as Yup from "yup";
import userApi from "../../api/modules/user.api";
import { setAuthModalOpen } from "../../redux/features/authModalSlice";
import { setUser } from "../../redux/features/userSlice";
import PasswordField from "./PasswordField";
import { fieldProps } from "./formField";
import brand from "../../configs/brand.config";

const SigninForm = ({ switchAuthState }) => {
    const dispatch = useDispatch();
    const [errorMessage, setErrorMessage] = useState();

    const form = useFormik({
        initialValues: { username: "", password: "" },
        validationSchema: Yup.object({
            username: Yup.string().trim().required("Username is required"),
            password: Yup.string().required("Password is required")
        }),
        onSubmit: async (values) => {
            setErrorMessage(undefined);
            const { response, err } = await userApi.signin({ ...values, username: values.username.trim() });

            if (response) {
                form.resetForm();
                dispatch(setUser(response));
                dispatch(setAuthModalOpen(false));
                toast.success(`Welcome back, ${response.displayName}!`);
            }
            if (err) setErrorMessage(err.message);
        }
    });

    return (
        <Box component="form" onSubmit={form.handleSubmit} noValidate>
            <Stack spacing={2.5}>
                <TextField label="Username" autoComplete="username" autoFocus fullWidth {...fieldProps(form, "username")} />
                <PasswordField label="Password" autoComplete="current-password" fullWidth {...fieldProps(form, "password")} />
                {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
                <Button type="submit" fullWidth size="large" variant="contained" loading={form.isSubmitting}>
                    Sign in
                </Button>
                <Typography variant="body2" color="text.secondary" textAlign="center">
                    New to {brand.name}?{" "}
                    <Button variant="text" size="small" onClick={switchAuthState} sx={{ paddingX: 1, minWidth: 0 }}>
                        Create an account
                    </Button>
                </Typography>
            </Stack>
        </Box>
    );
};

export default SigninForm;
