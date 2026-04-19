import { useState, useEffect } from "react";
import { Box, Alert, CircularProgress } from "@mui/material";
import ComplaintForm from "../../components/complaints/ComplaintForm";
import ComplaintList from "../../components/complaints/ComplaintList";
import { complaintsAPI } from "../../services/api";

const ComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch complaints on component mount
  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await complaintsAPI.getAll();

      if (response.success && response.data) {
        setComplaints(response.data.complaints || []);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch complaints");
      console.error("Error fetching complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      setError(null);
      const response = await complaintsAPI.create(data);

      if (response.success && response.data) {
        // Add the new complaint to the list
        setComplaints((prev) => [response.data.complaint, ...prev]);

        // Show success message (optional)
        alert("Complaint submitted successfully!");
      }
    } catch (err) {
      setError(err.message || "Failed to create complaint");
      console.error("Error creating complaint:", err);
      alert("Failed to create complaint. Please make sure you're logged in.");
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <ComplaintForm onSubmit={handleCreate} />

      {loading ? (
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      ) : (
        <ComplaintList complaints={complaints} />
      )}
    </Box>
  );
};

export default ComplaintsPage;

