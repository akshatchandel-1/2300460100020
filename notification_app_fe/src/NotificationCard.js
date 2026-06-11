import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";

const TYPE_COLOR = {
  Placement: "success",
  Result: "warning",
  Event: "info",
};

export default function NotificationCard({ notification, isNew, onClick }) {
  const { Type, Message, Timestamp } = notification;

  return (
    <Card
      onClick={onClick}
      sx={{
        mb: 1.5,
        cursor: "pointer",
        border: isNew ? "1px solid" : "1px solid transparent",
        borderColor: isNew ? "primary.main" : "divider",
        backgroundColor: isNew ? "primary.50" : "background.paper",
        transition: "box-shadow 0.15s",
        "&:hover": { boxShadow: 3 },
      }}
      elevation={isNew ? 2 : 1}
    >
      <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
          {isNew && (
            <CircleIcon sx={{ fontSize: 10, color: "primary.main" }} />
          )}
          <Chip
            label={Type}
            color={TYPE_COLOR[Type] ?? "default"}
            size="small"
            sx={{ fontWeight: 600, fontSize: "0.7rem" }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ ml: "auto" }}>
            {Timestamp}
          </Typography>
        </Box>
        <Typography
          variant="body2"
          sx={{
            fontWeight: isNew ? 600 : 400,
            color: isNew ? "text.primary" : "text.secondary",
            pl: isNew ? 2 : 0,
          }}
        >
          {Message}
        </Typography>
      </CardContent>
    </Card>
  );
}
