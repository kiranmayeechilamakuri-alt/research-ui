import { Typography, Box, Stack } from "@mui/material";
import robot from "../assets/robot.png";

function Header() {
  return (
    <Box
      sx={{
        padding: 4,
        borderBottom: "1px solid #e0e0e0",
        background: "#ffffff",
        alignItems: "center",
      }}
    >
       <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        {/* Left Side */}
         <Box sx={{ display: "flex", flexDirection: "column", marginRight: 10, marginLeft: 60, marginTop: 2, marginBottom: 2 }}>
            <Typography variant="h4" fontWeight="bold">
              {/* 🤖  */}
              AI Research Assistant
            </Typography>

            <Typography color="text.secondary">
              Multi-Agent Scientific Literature Analysis
            </Typography>
          </Box>

        {/* Right Side */}
        <Box
          component="img"
          src={robot}
          alt="AI Robot"
          sx={{
  width: 100,
  animation: "float 4s ease-in-out infinite",
  "@keyframes float": {
    "0%": { transform: "translateY(0px)" },
    "50%": { transform: "translateY(-10px)" },
    "100%": { transform: "translateY(0px)" },
  },
}}
        />
      </Stack>
    </Box>
  );
}

export default Header;