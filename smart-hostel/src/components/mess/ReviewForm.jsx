import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Rating from "@mui/material/Rating";
import { useState } from "react";

const mealTypes = ["Breakfast", "Lunch", "Snacks", "Dinner"];

const ReviewForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    date: new Date().toISOString().substring(0, 10),
    mealType: "",
    rating: 3,
    comment: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRatingChange = (_, value) =>
    setForm((prev) => ({ ...prev, rating: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm((prev) => ({
      ...prev,
      mealType: "",
      rating: 3,
      comment: "",
    }));
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: "auto", mb: 3 }}>
      <Typography variant="h6" mb={2} align="center">
        Mess Review
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          label="Date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          required
        />
        <TextField
          select
          label="Meal type"
          name="mealType"
          value={form.mealType}
          onChange={handleChange}
          margin="normal"
          fullWidth
          required
        >
          {mealTypes.map((m) => (
            <MenuItem key={m} value={m}>
              {m}
            </MenuItem>
          ))}
        </TextField>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 2,
            mb: 1,
          }}
        >
          <Typography sx={{ mr: 2 }}>Rating:</Typography>
          <Rating
            name="rating"
            value={form.rating}
            onChange={handleRatingChange}
          />
        </Box>

        <TextField
          label="Comment (optional)"
          name="comment"
          value={form.comment}
          onChange={handleChange}
          margin="normal"
          fullWidth
          multiline
          minRows={2}
        />

        <Button type="submit" variant="contained" sx={{ mt: 2, py: 1.2 }}>
          Submit Review
        </Button>
      </Box>
    </Paper>
  );
};

export default ReviewForm;
