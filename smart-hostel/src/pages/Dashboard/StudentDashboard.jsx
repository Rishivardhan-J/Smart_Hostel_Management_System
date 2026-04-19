import { useState, useEffect } from "react";
import { Grid, Paper, Typography, CircularProgress, Box, Alert } from "@mui/material";
import {
  ReportProblemOutlined,
  AssignmentTurnedInOutlined,
  RestaurantMenu,
} from "@mui/icons-material";
import { complaintsAPI, leavesAPI, messAPI } from "../../services/api";

const StatCard = ({ title, value, icon, loading }) => (
  <Paper
    sx={{
      p: 3,
      textAlign: "center",
      height: 140,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      transition: "all 0.3s ease-in-out",
      position: "relative",
      overflow: "hidden",
      "&:hover": {
        transform: "translateY(-8px)",
        boxShadow: "0 20px 40px -10px rgba(0,0,0,0.2)",
      },
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 4,
        background: "linear-gradient(90deg, #5a67d8, #ff6b35)",
      },
    }}
  >
    {icon}
    <Typography variant="subtitle2" color="text.secondary" mt={1}>
      {title}
    </Typography>
    {loading ? (
      <CircularProgress size={32} sx={{ mx: "auto", mt: 1 }} />
    ) : (
      <Typography variant="h4" color="primary" fontWeight={700}>
        {value}
      </Typography>
    )}
  </Paper>
);

const StudentDashboard = () => {
  const [stats, setStats] = useState({
    openComplaints: 0,
    pendingLeaves: 0,
    messRating: "N/A",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all data in parallel
      const [complaintsRes, leavesRes, messStatsRes] = await Promise.all([
        complaintsAPI.getAll({ status: "Pending,InProgress" }).catch(() => ({ data: { complaints: [] } })),
        leavesAPI.getAll({ status: "Pending" }).catch(() => ({ data: { leaves: [] } })),
        messAPI.getStats().catch(() => ({ data: { stats: null } })),
      ]);

      // Count open complaints (Pending + InProgress)
      const openComplaints = complaintsRes.data?.complaints?.length || 0;

      // Count pending leaves
      const pendingLeaves = leavesRes.data?.leaves?.length || 0;

      // Get average mess rating
      let messRating = "N/A";
      if (messStatsRes.data?.stats?.averageRating) {
        messRating = `${messStatsRes.data.stats.averageRating.toFixed(1)} / 5`;
      }

      setStats({
        openComplaints,
        pendingLeaves,
        messRating,
      });
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
      setError("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Typography variant="h4" mb={3}>
        Student Dashboard
      </Typography>

      {error && (
        <Alert severity="warning" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error} - Showing default values
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Open Complaints"
            value={stats.openComplaints}
            loading={loading}
            icon={
              <ReportProblemOutlined
                sx={{ fontSize: 40, color: "primary.main" }}
              />
            }
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Pending Leaves"
            value={stats.pendingLeaves}
            loading={loading}
            icon={
              <AssignmentTurnedInOutlined
                sx={{ fontSize: 40, color: "secondary.main" }}
              />
            }
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Average Mess Rating"
            value={stats.messRating}
            loading={loading}
            icon={
              <RestaurantMenu sx={{ fontSize: 40, color: "success.main" }} />
            }
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default StudentDashboard;

