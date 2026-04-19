import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

const LeaveForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    fromDate: "",
    toDate: "",
    reason: "",
    addressDuringLeave: "",
    parentEmail: "",
    advisorEmail: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      fromDate: "",
      toDate: "",
      reason: "",
      addressDuringLeave: "",
      parentEmail: "",
      advisorEmail: "",
    });
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: "auto", mb: 3 }}>
      <Typography variant="h6" mb={2} align="center">
        Apply for Leave
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          label="From Date"
          type="date"
          name="fromDate"
          value={form.fromDate}
          onChange={handleChange}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          required
        />
        <TextField
          label="To Date"
          type="date"
          name="toDate"
          value={form.toDate}
          onChange={handleChange}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          required
        />
        <TextField
          label="Reason"
          name="reason"
          value={form.reason}
          onChange={handleChange}
          margin="normal"
          fullWidth
          multiline
          minRows={2}
          required
        />
        <TextField
          label="Address during leave"
          name="addressDuringLeave"
          value={form.addressDuringLeave}
          onChange={handleChange}
          margin="normal"
          fullWidth
        />
        <TextField
          label="Parent Email"
          name="parentEmail"
          type="email"
          value={form.parentEmail}
          onChange={handleChange}
          margin="normal"
          fullWidth
          required
        />
        <TextField
          label="Class Advisor Email"
          name="advisorEmail"
          type="email"
          value={form.advisorEmail}
          onChange={handleChange}
          margin="normal"
          fullWidth
          required
        />
        <Button type="submit" variant="contained" sx={{ mt: 2, py: 1.2 }}>
          Submit Leave Request
        </Button>
      </Box>
    </Paper>
  );
};

export default LeaveForm;
