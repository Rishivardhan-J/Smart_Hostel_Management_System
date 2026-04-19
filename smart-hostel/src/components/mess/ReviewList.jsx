import {
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Rating,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

const mealColor = (mealType) => {
  switch (mealType) {
    case "Breakfast":
      return "primary";
    case "Lunch":
      return "success";
    case "Snacks":
      return "warning";
    case "Dinner":
      return "secondary";
    default:
      return "default";
  }
};

const ReviewList = ({ reviews }) => {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" mb={1}>
        Recent reviews
      </Typography>
      {reviews.length === 0 ? (
        <Typography color="text.secondary" sx={{ p: 2, textAlign: "center" }}>
          No reviews yet. Be the first to review today's food.
        </Typography>
      ) : (
        <List>
          {reviews.map((r) => (
            <ListItem key={r._id || r.id} alignItems="flex-start">
              <ListItemAvatar>
                <Avatar>{r.mealType[0]}</Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    flexWrap="wrap"
                  >
                    <Typography variant="subtitle1">
                      {r.mealType}
                    </Typography>
                    <Chip
                      label={new Date(r.date).toLocaleDateString()}
                      size="small"
                      variant="outlined"
                    />
                    <Rating
                      value={r.rating}
                      readOnly
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  </Stack>
                }
                secondary={
                  r.comment ? (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {r.comment}
                    </Typography>
                  ) : null
                }
              />
              <Chip
                label={`${r.rating}/5`}
                color={mealColor(r.mealType)}
                size="small"
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default ReviewList;
