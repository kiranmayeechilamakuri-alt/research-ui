import { useState } from "react";
import api from "../api/api";

import {
  Box,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SendRoundedIcon from "@mui/icons-material/SendRounded";

function ChatPanel() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {

    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentQuestion = question;

    setQuestion("");

    setLoading(true);

    try {

      const response = await api.post("/chat", {
        question: currentQuestion,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.answer,
        },
      ]);

    } catch (err) {

      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Unable to contact backend.",
        },
      ]);

    } finally {

      setLoading(false);

    }

  };

  return (

    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >

      {/* Chat Messages */}

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
          bgcolor: "#FAFBFC",
        }}
      >

        {messages.length === 0 && (

          <Box
            sx={{
              textAlign: "center",
              mt: 5,
            }}
          >

            <Typography
              variant="body1"
              fontWeight={600}
            >
              👋 Welcome!
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
            >
              Ask me anything about the indexed research papers.
            </Typography>

          </Box>

        )}

        {messages.map((msg, index) => (

          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent:
                msg.role === "user"
                  ? "flex-end"
                  : "flex-start",
              mb: 2,
            }}
          >

            <Paper
              elevation={0}
              sx={{
                maxWidth: "80%",

                px: 2,

                py: 1.5,

                borderRadius: 3,

                bgcolor:
                  msg.role === "user"
                    ? "#2563EB"
                    : "#FFFFFF",

                color:
                  msg.role === "user"
                    ? "#FFFFFF"
                    : "#111827",

                border:
                  msg.role === "assistant"
                    ? "1px solid #E5E7EB"
                    : "none",
              }}
            >

              <Typography
                sx={{
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.7,
                }}
              >
                {msg.content}
              </Typography>

            </Paper>

          </Box>

        ))}

        {loading && (

          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >

            <CircularProgress size={20} />

            <Typography
              color="text.secondary"
            >
              Research Agent is thinking...
            </Typography>

          </Stack>

        )}

      </Box>

      {/* Bottom Input */}

      <Box
        sx={{
          p: 2,
          borderTop: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
        }}
      >

        <Stack
          direction="row"
          spacing={1}
        >

          <TextField
            fullWidth
            size="small"
            placeholder="Ask anything about the research..."

            value={question}

            onChange={(e) => setQuestion(e.target.value)}

            onKeyDown={(e) => {

              if (e.key === "Enter") {

                askQuestion();

              }

            }}

            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "30px",
              },
            }}

          />

          <IconButton
            color="primary"
            onClick={askQuestion}
            disabled={loading}
            sx={{
              bgcolor: "#2563EB",

              color: "white",

              "&:hover": {
                bgcolor: "#1D4ED8",
              },

              width: 46,

              height: 46,
            }}
          >

            <SendRoundedIcon />

          </IconButton>

        </Stack>

      </Box>

    </Box>

  );

}

export default ChatPanel;