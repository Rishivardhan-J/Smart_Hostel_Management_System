import { useContext, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Menu,
  MenuItem,
} from "@mui/material";
import { Brightness4, Brightness7, Menu as MenuIcon } from "@mui/icons-material";
import { ColorModeContext } from "../../theme/ThemeContext";
import { useAuth } from "../../context/AuthContext";

const Topbar = ({ drawerWidth }) => {
  const { mode, toggleColorMode } = useContext(ColorModeContext);
  const { user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        width: { md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
      }}
    >
      <Toolbar>
        <IconButton
          edge="start"
          sx={{ mr: 2, display: { md: "none" } }}
          color="inherit"
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Smart Hostel Management
        </Typography>

        <IconButton color="inherit" onClick={toggleColorMode} sx={{ mr: 1 }}>
          {mode === "dark" ? <Brightness7 /> : <Brightness4 />}
        </IconButton>

        <Box>
          <Typography
            variant="body2"
            sx={{ cursor: "pointer" }}
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            {user ? user.name : "Guest"}
          </Typography>
          <Menu
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem
              onClick={() => {
                logout();
                setAnchorEl(null);
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
