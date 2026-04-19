import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    MenuItem,
    Link as MuiLink,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import FormContainer from "../../theme/FormContainer";

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "student",
        hostel: "",
        roomNumber: "",
        phone: "",
    });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const result = await register(form);

        setLoading(false);

        if (result && result.success) {
            navigate("/dashboard");
        }
    };

    return (
        <FormContainer>
            <Typography variant="h4" mb={2} align="center">
                Register
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
                <TextField
                    fullWidth
                    label="Full Name"
                    margin="normal"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <TextField
                    fullWidth
                    label="Email"
                    margin="normal"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <TextField
                    fullWidth
                    label="Password"
                    margin="normal"
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    helperText="Minimum 6 characters"
                />
                <TextField
                    select
                    fullWidth
                    label="Role"
                    margin="normal"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    required
                >
                    <MenuItem value="student">Student</MenuItem>
                    <MenuItem value="warden">Warden</MenuItem>
                    <MenuItem value="staff">Staff</MenuItem>
                    <MenuItem value="advisor">Advisor</MenuItem>
                    <MenuItem value="admin">Admin</MenuItem>
                </TextField>

                {form.role === "student" && (
                    <>
                        <TextField
                            fullWidth
                            label="Hostel"
                            margin="normal"
                            name="hostel"
                            value={form.hostel}
                            onChange={handleChange}
                            required
                            placeholder="e.g., Block A"
                        />
                        <TextField
                            fullWidth
                            label="Room Number"
                            margin="normal"
                            name="roomNumber"
                            value={form.roomNumber}
                            onChange={handleChange}
                            required
                            placeholder="e.g., 101"
                        />
                    </>
                )}

                <TextField
                    fullWidth
                    label="Phone Number"
                    margin="normal"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10 digit number"
                    inputProps={{ maxLength: 10 }}
                />

                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{ mt: 3, py: 1.5 }}
                >
                    {loading ? "Creating Account..." : "Register"}
                </Button>

                <Box sx={{ mt: 2, textAlign: "center" }}>
                    <Typography variant="body2">
                        Already have an account?{" "}
                        <MuiLink component={Link} to="/login" underline="hover">
                            Login here
                        </MuiLink>
                    </Typography>
                </Box>
            </Box>
        </FormContainer>
    );
};

export default Register;
