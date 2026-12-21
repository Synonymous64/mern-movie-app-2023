// Wires a Formik field into MUI TextField props (value, change, blur, error text).
export const fieldProps = (form, name) => ({
    name,
    id: name,
    value: form.values[name],
    onChange: form.handleChange,
    onBlur: form.handleBlur,
    error: Boolean(form.touched[name] && form.errors[name]),
    helperText: form.touched[name] && form.errors[name]
});
