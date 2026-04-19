import { useState, useEffect } from "react";
import { Box, Alert, CircularProgress } from "@mui/material";
import LeaveForm from "../../components/leave/LeaveForm";
import LeaveList from "../../components/leave/LeaveList";
import { leavesAPI } from "../../services/api";

const LeavePage = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch leave requests on component mount
  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await leavesAPI.getAll();

      if (response.success && response.data) {
        setLeaves(response.data.leaves || []);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch leave requests");
      console.error("Error fetching leaves:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      setError(null);
      const response = await leavesAPI.create(data);

      if (response.success && response.data) {
        // Add the new leave request to the list
        setLeaves((prev) => [response.data.leave, ...prev]);
        alert("Leave request submitted successfully!");
      }
    } catch (err) {
      setError(err.message || "Failed to submit leave request");
      console.error("Error creating leave request:", err);
      alert(err.message || "Failed to submit leave request. Please make sure you're logged in.");
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <LeaveForm onSubmit={handleCreate} />

      {loading ? (
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      ) : (
        <LeaveList leaves={leaves} />
      )}
    </Box>
  );
};

export default LeavePage;

