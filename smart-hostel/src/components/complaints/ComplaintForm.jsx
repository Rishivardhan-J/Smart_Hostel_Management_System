import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

const ComplaintForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    category: "",
    location: "",
    description: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ category: "", location: "", description: "" });
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: "auto", mb: 3 }}>
      <Typography variant="h6" mb={2} align="center">
        New Complaint
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          select
          label="Category"
          name="category"
          value={form.category}
          onChange={handleChange}
          margin="normal"
          fullWidth
          required
        >
          {["Electrical", "Plumbing", "Furniture", "Cleaning", "Internet", "Security", "Other"].map(
            (c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            )
          )}
        </TextField>
        <TextField
          label="Location (Room / Block)"
          name="location"
          value={form.location}
          onChange={handleChange}
          margin="normal"
          fullWidth
        />
        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          margin="normal"
          fullWidth
          multiline
          minRows={3}
          required
        />
        <Button type="submit" variant="contained" sx={{ mt: 2, py: 1.2 }}>
          Submit Complaint
        </Button>
      </Box>
    </Paper>
  );
};

export default ComplaintForm;
