import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import StarIcon from "@mui/icons-material/Star";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <AppBar position="sticky" elevation={1} sx={{ backgroundColor: "#1a1a2e" }}>
      <Toolbar sx={{ gap: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1, letterSpacing: 0.5 }}>
          CampusNotify
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            color="inherit"
            startIcon={<NotificationsIcon />}
            onClick={() => navigate("/")}
            sx={{
              fontWeight: pathname === "/" ? 700 : 400,
              borderBottom: pathname === "/" ? "2px solid white" : "none",
              borderRadius: 0,
            }}
          >
            All
          </Button>
          <Button
            color="inherit"
            startIcon={<StarIcon />}
            onClick={() => navigate("/priority")}
            sx={{
              fontWeight: pathname === "/priority" ? 700 : 400,
              borderBottom: pathname === "/priority" ? "2px solid white" : "none",
              borderRadius: 0,
            }}
          >
            Priority
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
