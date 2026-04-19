import { createTheme } from "@mui/material/styles";

export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    // Modern vibrant primary (indigo + teal gradient feel)
    primary: {
      light: "#667eea",
      main: "#5a67d8", // Beautiful indigo
      dark: "#4c51bf",
      contrastText: "#fff",
    },
    // Warm secondary (orange-gold)
    secondary: {
      light: "#ff8a65",
      main: "#ff6b35", // Vibrant coral-orange
      dark: "#e55a24",
      contrastText: "#fff",
    },
    // Hostel-specific accent (green for approvals)
    success: {
      main: "#38a169",
    },
    // Enhanced backgrounds
    background: {
      default: mode === "light" ? "#fafbfc" : "#0f172a",
      paper: mode === "light" ? "#ffffff" : "#1e293b",
    },
    // Subtle gradients for modern feel
    gradients: {
      primary: mode === "light" 
        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        : "linear-gradient(135deg, #5a67d8 0%, #4c51bf 100%)",
    },
  },
  shape: {
    borderRadius: 12, // Softer rounded corners
  },
  typography: {
    fontFamily: `"Inter", "Segoe UI", "Roboto", sans-serif`,
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: mode === "light"
            ? "0 4px 6px -1px rgba(0, 0,0, 0.1)"
            : "0 10px 15px -3px rgba(0, 0,0, 0.4)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          boxShadow: "0 4px 14px 0 rgba(90, 103, 216, 0.39)",
          "&:hover": {
            boxShadow: "0 6px 20px 0 rgba(90, 103, 216, 0.5)",
          },
        },
      },
    },
  },
});

export const createAppTheme = (mode) => createTheme(getDesignTokens(mode));
