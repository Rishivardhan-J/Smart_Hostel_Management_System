import { useContext } from "react";
import {
  Box,
  FormControlLabel,
  Paper,
  Switch,
  Typography,
} from "@mui/material";
import { ColorModeContext } from "../../theme/ThemeContext";

const SettingsPage = () => {
  const { mode, toggleColorMode } = useContext(ColorModeContext);

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Settings
      </Typography>
      <Paper sx={{ p: 2, maxWidth: 400 }}>
        <Typography variant="subtitle1" gutterBottom>
          Appearance
        </Typography>
        <FormControlLabel
          control={
            <Switch
              checked={mode === "dark"}
              onChange={toggleColorMode}
              color="primary"
            />
          }
          label={mode === "dark" ? "Dark mode" : "Light mode"}
        />
      </Paper>
    </Box>
  );
};

export default SettingsPage;
