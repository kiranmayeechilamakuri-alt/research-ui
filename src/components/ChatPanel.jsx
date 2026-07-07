import { useState } from "react";
import api from "../api/api";

import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

function ChatPanel() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {

    if (question.trim() === "") return;

    const userMessage = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {

      const response = await api.post("/ask", {
        question: question,
      });

      const assistantMessage = {
        role: "assistant",
        content: response.data.answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);

    } catch (err) {

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to contact backend.",
        },
      ]);

      console.error(err);

    } finally {

      setLoading(false);

      setQuestion("");

    }

  };

  return (

    <Paper
      elevation={2}
      sx={{
        m: 4,
        p: 3,
        borderRadius: 3,
      }}
    >

      <Typography
        variant="h5"
        fontWeight="bold"
        mb={3}
      >
        💬 Ask Research Assistant
      </Typography>

      <Box
        sx={{
          minHeight: 350,
          maxHeight: 500,
          overflowY: "auto",
          mb: 3,
        }}
      >

        {messages.length === 0 && (

          <Typography color="text.secondary">

            Ask any question about the indexed papers.

          </Typography>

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
              sx={{
                p: 2,
                maxWidth: "75%",
                bgcolor:
                  msg.role === "user"
                    ? "#1976d2"
                    : "#f5f5f5",

                color:
                  msg.role === "user"
                    ? "white"
                    : "black",

                borderRadius: 3,
              }}
            >

              <Typography>

                {msg.content}

              </Typography>

            </Paper>

          </Box>

        ))}

        {loading && (

          <CircularProgress />

        )}

      </Box>

      <Stack
        direction="row"
        spacing={2}
      >

        <TextField
          fullWidth
          placeholder="Ask about the research..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {

            if (e.key === "Enter") {

              askQuestion();

            }

          }}
        />

        <Button
          variant="contained"
          onClick={askQuestion}
          disabled={loading}
        >
          Send
        </Button>

      </Stack>

    </Paper>

  );

}

export default ChatPanel;