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

import SearchIcon from "@mui/icons-material/Search";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

function ResearchSetup({

  setResult,

  setShowPipeline,

  setBuildId,

}) {

  const [topic, setTopic] = useState("");

  const [maxPapers, setMaxPapers] = useState(5);

  const [loading, setLoading] = useState(false);

  const buildKnowledgeBase = async () => {

    if (topic.trim() === "") return;

    try {

      setLoading(true);

      // Reset previous results
      setResult(null);

      // Reset pipeline
      setBuildId(prev => prev + 1);

      // Show pipeline
      setShowPipeline(true);

      const response = await api.post("/build", {

        topic,

        max_papers: maxPapers,

      });

      setResult(response.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  return (

    <Paper
      elevation={0}
      sx={{
        mx: "auto",
        p: 4,
        borderRadius: 4,
        border: "1px solid #E5E7EB",
        bgcolor: "#FFFFFF",
      }}
    >

      {/* Header */}

      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          gap: 2,
          mb: 4,
        }}
      >

        <SearchIcon
          sx={{
            fontSize: 30,
            color: "#2563EB",
            mt: "2px",
          }}
        />

        <Box>

          <Typography
            variant="h5"
            fontWeight={700}
            lineHeight={1.2}
          >

            Research Setup

          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 1 }}
          >

            Configure your literature search and build the knowledge base.

          </Typography>

        </Box>

      </Box>

      {/* Form */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "3fr 1fr auto",
          },
          gap: 2,
          alignItems: "center",
        }}
      >

        <TextField
          label="Research Topic"
          placeholder="e.g. Lung Cancer Prognosis using AI"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              height: 56,
              borderRadius: 3,
            },
          }}
        />

        <TextField
          select
          label="Max Papers"
          value={maxPapers}
          onChange={(e) => setMaxPapers(Number(e.target.value))}
          sx={{
            "& .MuiOutlinedInput-root": {
              height: 56,
              borderRadius: 3,
            },
          }}
        >

          {[3, 5, 10, 15, 20].map((n) => (

            <MenuItem
              key={n}
              value={n}
            >

              {n}

            </MenuItem>

          ))}

        </TextField>

        <Button
          variant="contained"
          startIcon={<AutoAwesomeIcon />}
          onClick={buildKnowledgeBase}
          disabled={loading}
          sx={{
            height: 56,
            minWidth: 260,
            px: 4,
            borderRadius: 3,
            fontWeight: 700,
            fontSize: 16,
            textTransform: "none",
            boxShadow: "none",

            "&:hover": {
              boxShadow: 4,
            },
          }}
        >

          {loading ? "Building..." : "Build Knowledge Base"}

        </Button>

      </Box>

    </Paper>

  );

}

export default ResearchSetup;