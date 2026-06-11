import {
  Box, Typography, ToggleButton, ToggleButtonGroup,
  CircularProgress, Alert, Button, Chip
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { useNotifications } from "../hooks/useNotifications";
import NotificationCard from "../components/NotificationCard";

const TYPES = ["", "Placement", "Result", "Event"];
const LABELS = { "": "All", Placement: "Placement", Result: "Result", Event: "Event" };

export default function AllNotifications() {
  const { notifications, loading, error, filter, setFilter, viewed, markViewed, markAllViewed, refresh } =
    useNotifications();

  const newCount = notifications.filter((n) => !viewed.has(n.ID)).length;

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h5" fontWeight={700} sx={{ flexGrow: 1 }}>
          Notifications
          {newCount > 0 && (
            <Chip label={`${newCount} new`} color="primary" size="small" sx={{ ml: 1, fontWeight: 600 }} />
          )}
        </Typography>
        <Button size="small" startIcon={<DoneAllIcon />} onClick={markAllViewed} disabled={newCount === 0}>
          Mark all read
        </Button>
        <Button size="small" startIcon={<RefreshIcon />} onClick={refresh}>
          Refresh
        </Button>
      </Box>

      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={(_, val) => { if (val !== null) setFilter(val); }}
        sx={{ mb: 2, flexWrap: "wrap" }}
        size="small"
      >
        {TYPES.map((t) => (
          <ToggleButton key={t} value={t} sx={{ textTransform: "none", fontWeight: 600 }}>
            {LABELS[t]}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Typography color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
          No notifications found.
        </Typography>
      )}

      {!loading &&
        notifications.map((n) => (
          <NotificationCard
            key={n.ID}
            notification={n}
            isNew={!viewed.has(n.ID)}
            onClick={() => markViewed(n.ID)}
          />
        ))}
    </Box>
  );
}
