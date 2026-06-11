import {
  Box, Typography, CircularProgress, Alert,
  Slider, Button, Divider
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useState } from "react";
import { useNotifications } from "../hooks/useNotifications";
import NotificationCard from "../components/NotificationCard";

export default function PriorityInbox() {
  const [topN, setTopN] = useState(10);
  const { prioritized, loading, error, viewed, markViewed, refresh } = useNotifications();

  const top = prioritized.slice(0, topN);
  const newCount = top.filter((n) => !viewed.has(n.ID)).length;

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 1, flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h5" fontWeight={700} sx={{ flexGrow: 1 }}>
          Priority Inbox
        </Typography>
        <Button size="small" startIcon={<RefreshIcon />} onClick={refresh}>
          Refresh
        </Button>
      </Box>

      <Typography variant="body2" color="text.secondary" mb={2}>
        Showing top <strong>{topN}</strong> notifications · Priority: Placement &gt; Result &gt; Event · {newCount} unread
      </Typography>

      <Box sx={{ px: 1, mb: 3 }}>
        <Typography variant="caption" color="text.secondary" gutterBottom>
          Show top n notifications
        </Typography>
        <Slider
          value={topN}
          onChange={(_, val) => setTopN(val)}
          min={5}
          max={20}
          step={5}
          marks={[
            { value: 5, label: "5" },
            { value: 10, label: "10" },
            { value: 15, label: "15" },
            { value: 20, label: "20" },
          ]}
          sx={{ maxWidth: 300 }}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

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

      {!loading && !error && top.length === 0 && (
        <Typography color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
          No notifications available.
        </Typography>
      )}

      {!loading &&
        top.map((n, i) => (
          <Box key={n.ID}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ minWidth: 24 }}>
                #{i + 1}
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <NotificationCard
                  notification={n}
                  isNew={!viewed.has(n.ID)}
                  onClick={() => markViewed(n.ID)}
                />
              </Box>
            </Box>
          </Box>
        ))}
    </Box>
  );
}
