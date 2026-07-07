import { Typography, Box } from "@mui/material";

function Header() {
  return (
    <Box
      sx={{
        padding: 4,
        borderBottom: "1px solid #e0e0e0",
        background: "#ffffff",
      }}
    >
      <Typography variant="h4" fontWeight="bold">
        🤖 AI Research Assistant
      </Typography>

      <Typography color="text.secondary">
        Multi-Agent Scientific Literature Analysis
      </Typography>
    </Box>
  );
}

export default Header;