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

const SignupForm = ({ switchAuthState }) => {
    const dispatch = useDispatch();
    const [errorMessage, setErrorMessage] = useState();

    const form = useFormik({
        initialValues: { username: "", displayName: "", password: "", confirmPassword: "" },
        validationSchema: Yup.object({
            username: Yup.string()
                .trim()
                .min(3, "Username must be at least 3 characters")
                .max(30, "Username must be at most 30 characters")
                .matches(/^[a-zA-Z0-9_.]+$/, "Only letters, numbers, _ and . are allowed")
                .required("Username is required"),
            displayName: Yup.string()
                .trim()
                .min(2, "Display name must be at least 2 characters")
                .max(40, "Display name must be at most 40 characters")
                .required("Display name is required"),
            password: Yup.string()
                .min(8, "Password must be at least 8 characters")
                .required("Password is required"),
            confirmPassword: Yup.string()
                .oneOf([Yup.ref("password")], "Passwords do not match")
                .required("Please confirm your password")
        }),
        onSubmit: async (values) => {
            setErrorMessage(undefined);
            const { response, err } = await userApi.signup({
                ...values,
                username: values.username.trim(),
                displayName: values.displayName.trim()
            });

            if (response) {
                form.resetForm();
                dispatch(setUser(response));
                dispatch(setAuthModalOpen(false));
                toast.success(`Welcome to ${brand.name}, ${response.displayName}!`);
            }
            if (err) setErrorMessage(err.message);
        }
    });

    return (
        <Box component="form" onSubmit={form.handleSubmit} noValidate>
            <Stack spacing={2.5}>
                <TextField label="Username" autoComplete="username" autoFocus fullWidth {...fieldProps(form, "username")} />
                <TextField label="Display name" autoComplete="nickname" fullWidth {...fieldProps(form, "displayName")} />
                <PasswordField label="Password" autoComplete="new-password" fullWidth {...fieldProps(form, "password")} />
                <PasswordField label="Confirm password" autoComplete="new-password" fullWidth {...fieldProps(form, "confirmPassword")} />
                {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
                <Button type="submit" fullWidth size="large" variant="contained" loading={form.isSubmitting}>
                    Create account
                </Button>
                <Typography variant="body2" color="text.secondary" textAlign="center">
                    Already have an account?{" "}
                    <Button variant="text" size="small" onClick={switchAuthState} sx={{ paddingX: 1, minWidth: 0 }}>
                        Sign in
                    </Button>
                </Typography>
            </Stack>
        </Box>
    );
};

export default SignupForm;
