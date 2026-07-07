import { useState } from "react";
import api from "../api/api";

import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

function ResearchSetup({ setResult }) {

  // Stores the research topic typed by the user
  const [topic, setTopic] = useState("");

  // Stores the selected number of papers
  const [maxPapers, setMaxPapers] = useState(5);

  // Used to show "Building..." while the backend is working
  const [loading, setLoading] = useState(false);

  // Called when the button is clicked
  const buildKnowledgeBase = async () => {

        console.log("================================");
        console.log("Topic:", topic);
        console.log("Max Papers:", maxPapers);
        console.log("================================");

        try {

            setLoading(true);

            const payload = {
                topic: topic,
                max_papers: maxPapers,
            };

            console.log("Sending Payload:", payload);

            const response = await api.post("/build", payload);

            console.log("Backend Response:");
            setResult(response.data);
            alert("Knowledge Base Built Successfully!");
        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

  return (

    <Paper
      elevation={2}
      sx={{
        margin: 4,
        padding: 3,
        borderRadius: 3,
      }}
    >

      <Typography variant="h6" mb={2}>
        🔍 Research Setup
      </Typography>

      <Box
        display="flex"
        gap={2}
        alignItems="center"
        flexWrap="wrap"
      >

        <TextField
          label="Research Topic"
          placeholder="Enter your research topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          sx={{ flex: 1 }}
        />

        <TextField
          select
          label="Max Papers"
          value={maxPapers}
          onChange={(e) => setMaxPapers(Number(e.target.value))}
          sx={{ width: 150 }}
        >

          {[3, 5, 10, 15, 20].map((n) => (

            <MenuItem key={n} value={n}>
              {n}
            </MenuItem>

          ))}

        </TextField>

        <Button
          variant="contained"
          size="large"
          onClick={buildKnowledgeBase}
          disabled={loading}
        >
          {loading ? "Building..." : "Build Knowledge Base"}
        </Button>

      </Box>

    </Paper>

  );
}

export default ResearchSetup;