import { useState } from "react";

import {
  Avatar,
  Box,
  Chip,
  Fade,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import robot from "../assets/robot.png";
import ChatPanel from "./ChatPanel";

export default function FloatingChat() {

  const [open, setOpen] = useState(false);

  return (
    <>

      {/* Floating Robot Button */}

      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 3000,
        }}
      >
        <Paper
          elevation={8}
          onClick={() => setOpen(true)}
          sx={{
            width: 72,
            height: 72,

            borderRadius: "50%",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            cursor: "pointer",

            bgcolor: "#2563EB",

            transition: "0.25s",

            "&:hover": {
              transform: "scale(1.08)",
            },
          }}
        >
          <Avatar
            src={robot}
            sx={{
              width: 56,
              height: 56,
            }}
          />
        </Paper>
      </Box>

      {/* Chat Window */}

      <Fade in={open}>

        <Paper
          elevation={10}
          sx={{

            position: "fixed",

            right: 24,

            bottom: 110,

            width: 390,

            height: 560,

            display: open ? "flex" : "none",

            flexDirection: "column",

            borderRadius: 4,

            overflow: "hidden",

            zIndex: 2999,

            boxShadow: "0px 15px 40px rgba(0,0,0,.18)",

          }}
        >

          {/* Header */}

          <Box
            sx={{
              background:
                "linear-gradient(135deg,#2563EB,#1D4ED8)",

              color: "white",

              px: 3,

              py: 2,

              display: "flex",

              justifyContent: "space-between",

              alignItems: "center",

              flexShrink: 0,
            }}
          >

            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
            >

              <Avatar src={robot} />

              <Box>

                <Typography fontWeight={700}>

                  AI Research Assistant

                </Typography>

                <Typography
                  variant="body2"
                  sx={{ opacity: .9 }}
                >

                  Online

                </Typography>

              </Box>

            </Stack>

            <IconButton
              onClick={() => setOpen(false)}
              sx={{
                color: "white",

                bgcolor: "rgba(255,255,255,.15)",

                "&:hover": {
                  bgcolor: "rgba(255,255,255,.25)",
                },
              }}
            >

              <CloseIcon />

            </IconButton>

          </Box>

          {/* Welcome Section */}

          <Box
            sx={{
              p: 2.5,

              bgcolor: "#F8FAFC",

              borderBottom: "1px solid #E5E7EB",
            }}
          >

            <Typography
              fontWeight={600}
            >

              👋 Welcome!

            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >

              Ask anything about the indexed research papers.

            </Typography>

            <Stack
              direction="row"
              spacing={1}
              mt={2}
              useFlexGap
              flexWrap="wrap"
            >

              <Chip
                size="small"
                label="Summarize papers"
              />

              <Chip
                size="small"
                label="Compare methods"
              />

              <Chip
                size="small"
                label="Research gaps"
              />

              <Chip
                size="small"
                label="Future work"
              />

            </Stack>

          </Box>

          {/* Chat */}

          <Box
            sx={{
              flex: 1,
              overflow: "hidden",
            }}
          >

            <ChatPanel />

          </Box>

        </Paper>

      </Fade>

    </>
  );

}