import { Grid, Paper, Typography } from "@mui/material";
import {
  ReportProblemOutlined,
  AssignmentTurnedInOutlined,
  RestaurantMenu,
  PeopleOutlined,
} from "@mui/icons-material";

const StatCard = ({ title, value, icon }) => (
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
    <Typography variant="h4" color="primary" fontWeight={700}>
      {value}
    </Typography>
  </Paper>
);

const AdminDashboard = () => {
  return (
    <div>
      <Typography variant="h4" mb={3}>
        Admin Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Total Complaints"
            value={24}
            icon={
              <ReportProblemOutlined
                sx={{ fontSize: 40, color: "primary.main" }}
              />
            }
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Leaves Pending Approval"
            value={6}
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
            value="3.8 / 5"
            icon={
              <RestaurantMenu sx={{ fontSize: 40, color: "success.main" }} />
            }
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default AdminDashboard;
