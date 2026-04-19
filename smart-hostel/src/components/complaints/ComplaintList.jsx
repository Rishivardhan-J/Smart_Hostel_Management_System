import {
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Box,
} from "@mui/material";

const statusColor = (status) => {
  if (status === "Resolved") return "success";
  if (status === "InProgress") return "warning";
  if (status === "Pending") return "default";
  return "default";
};

const ComplaintList = ({ complaints }) => {
  if (!complaints || complaints.length === 0) {
    return (
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" mb={1}>
          Your Complaints
        </Typography>
        <Box p={4} textAlign="center">
          <Typography color="text.secondary">
            No complaints yet. Submit your first complaint above.
          </Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" mb={1}>
        Your Complaints
      </Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Category</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {complaints.map((c) => (
            <TableRow key={c._id || c.id}>
              <TableCell>{c.category}</TableCell>
              <TableCell>{c.location}</TableCell>
              <TableCell>{c.description}</TableCell>
              <TableCell>
                <Chip label={c.status} color={statusColor(c.status)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default ComplaintList;

