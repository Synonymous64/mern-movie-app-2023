import usePageTitle from "../hooks/usePageTitle";
import { Box, Button, Paper, Stack } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import PageHeader from "../components/common/PageHeader";
import PasswordField from "../components/common/PasswordField";
import { fieldProps } from "../components/common/formField";
import uiConfigs from "../configs/ui.configs";
import userApi from "../api/modules/user.api";
import { setUser } from "../redux/features/userSlice";
import { setAuthModalOpen } from "../redux/features/authModalSlice";

const PasswordUpdate = () => {
    usePageTitle("Change password");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const form = useFormik({
        initialValues: { password: "", newPassword: "", confirmNewPassword: "" },
        validationSchema: Yup.object({
            password: Yup.string().required("Current password is required"),
            newPassword: Yup.string()
                .min(8, "New password must be at least 8 characters")
                .notOneOf([Yup.ref("password")], "New password must be different")
                .required("New password is required"),
            confirmNewPassword: Yup.string()
                .oneOf([Yup.ref("newPassword")], "Passwords do not match")
                .required("Please confirm your new password")
        }),
        onSubmit: async (values) => {
            const { response, err } = await userApi.passwordUpdate(values);
            if (err) toast.error(err.message);
            if (response) {
                form.resetForm();
                navigate("/");
                dispatch(setUser(null));
                dispatch(setAuthModalOpen(true));
                toast.success("Password updated. Please sign in again.");
            }
        }
    });

    return (
        <>
            <PageHeader title="Change password" subtitle="You'll be signed out and asked to sign in with your new password." />
            <Box sx={{ ...uiConfigs.style.mainContent, marginTop: 3 }}>
                <Paper variant="outlined" component="form" onSubmit={form.handleSubmit} noValidate
                    sx={{ maxWidth: 480, padding: { xs: 2.5, md: 4 }, borderRadius: 4 }}>
                    <Stack spacing={2.5}>
                        <PasswordField label="Current password" autoComplete="current-password" fullWidth {...fieldProps(form, "password")} />
                        <PasswordField label="New password" autoComplete="new-password" fullWidth {...fieldProps(form, "newPassword")} />
                        <PasswordField label="Confirm new password" autoComplete="new-password" fullWidth {...fieldProps(form, "confirmNewPassword")} />
                        <Button type="submit" variant="contained" size="large" fullWidth loading={form.isSubmitting}>
                            Update password
                        </Button>
                    </Stack>
                </Paper>
            </Box>
        </>
    );
};

export default PasswordUpdate;
