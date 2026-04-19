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
  if (status === "Approved") return "success";
  if (status === "Rejected") return "error";
  return "default";
};

const LeaveList = ({ leaves }) => {
  if (!leaves || leaves.length === 0) {
    return (
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" mb={1}>
          Your Leave Requests
        </Typography>
        <Box p={4} textAlign="center">
          <Typography color="text.secondary">
            No leave requests yet. Submit your first request above.
          </Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" mb={1}>
        Your Leave Requests
      </Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>From - To</TableCell>
            <TableCell>Reason</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {leaves.map((l) => (
            <TableRow key={l._id || l.id}>
              <TableCell>
                {new Date(l.fromDate).toLocaleDateString()} -{" "}
                {new Date(l.toDate).toLocaleDateString()}
              </TableCell>
              <TableCell>{l.reason}</TableCell>
              <TableCell>
                <Chip label={l.status} color={statusColor(l.status)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default LeaveList;

