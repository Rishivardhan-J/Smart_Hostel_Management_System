import { useMemo, useState, useEffect } from "react";
import { Box, Grid, Paper, Typography, Alert, CircularProgress } from "@mui/material";
import ReviewForm from "../../components/mess/ReviewForm";
import ReviewList from "../../components/mess/ReviewList";
import { messAPI } from "../../services/api";

const MessReviewPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch reviews on component mount
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await messAPI.getReviews();

      if (response.success && response.data) {
        setReviews(response.data.reviews || []);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch reviews");
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      setError(null);
      const response = await messAPI.createReview(data);

      if (response.success && response.data) {
        // Add the new review to the list
        setReviews((prev) => [response.data.review, ...prev]);
        alert("Review submitted successfully!");
      }
    } catch (err) {
      setError(err.message || "Failed to submit review");
      console.error("Error creating review:", err);
      alert(err.message || "Failed to submit review. Please make sure you're logged in.");
    }
  };

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Mess Reviews
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2} mb={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Overall Average Rating
            </Typography>
            <Typography variant="h4">{averageRating} / 5</Typography>
            <Typography variant="caption" color="text.secondary">
              Based on {reviews.length} reviews
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <ReviewForm onSubmit={handleCreate} />

      {loading ? (
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      ) : (
        <ReviewList reviews={reviews} />
      )}
    </Box>
  );
};

export default MessReviewPage;

