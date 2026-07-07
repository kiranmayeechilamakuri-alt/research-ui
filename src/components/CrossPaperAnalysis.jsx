import {
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";

import ReactMarkdown from "react-markdown";

import PsychologyIcon from "@mui/icons-material/Psychology";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import InsightsIcon from "@mui/icons-material/Insights";
import HubIcon from "@mui/icons-material/Hub";

function getSectionIcon(title) {

  const t = title.toLowerCase();

  const iconStyle = {
    fontSize: 30,
    flexShrink: 0,
  };

  if (t.includes("overview"))
    return <HubIcon sx={{ ...iconStyle, color: "#7C3AED" }} />;

  if (t.includes("agreement"))
    return <PsychologyIcon sx={{ ...iconStyle, color: "#7C3AED" }} />;

  if (t.includes("disagreement"))
    return <CompareArrowsIcon sx={{ ...iconStyle, color: "#7C3AED" }} />;

  if (t.includes("method"))
    return <CompareArrowsIcon sx={{ ...iconStyle, color: "#7C3AED" }} />;

  if (t.includes("trend"))
    return <TrendingUpIcon sx={{ ...iconStyle, color: "#16A34A" }} />;

  if (t.includes("insight"))
    return <InsightsIcon sx={{ ...iconStyle, color: "#EA580C" }} />;

  return <PsychologyIcon sx={{ ...iconStyle, color: "#7C3AED" }} />;

}

function CrossPaperAnalysis({ analysis }) {

  if (!analysis) return null;

  // Split on every heading (## and ###)
  const sections = analysis
    .split(/(?=^##\s|^###\s)/gm)
    .filter(section => section.trim() !== "");

  return (

    <Box>

      {/* ================= HERO ================= */}

      <Card
        elevation={0}
        sx={{
          mb: 4,
          borderRadius: 4,
          background:
            "linear-gradient(135deg,#7C3AED,#5B21B6)",
          color: "white",
        }}
      >

        <CardContent sx={{ p: 5 }}>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
            }}
          >
            🧠 Cross-Paper Analysis
          </Typography>

          <Typography
            sx={{
              mt: 2,
              opacity: .95,
              fontSize: 18,
            }}
          >
            Comparative analysis synthesized across multiple research papers.
          </Typography>

        </CardContent>

      </Card>

      {/* ================= Sections ================= */}

      {sections.map((section, index) => {

        const lines = section.trim().split("\n");

        const title = lines[0]
          .replace(/^#+\s*/, "")
          .replace(/^[\d.\s]+/, "")
          .trim();

        const content = lines.slice(1).join("\n").trim();

        return (

          <Card
            key={index}
            elevation={0}
            sx={{

              mb: 4,

              borderRadius: 4,

              borderLeft: "8px solid #7C3AED",

              border: "1px solid #E5E7EB",

              overflow: "hidden",

              transition: ".25s",

              "&:hover": {

                transform: "translateY(-3px)",

                boxShadow: 5,

              },

            }}
          >

            <CardContent sx={{ p: 4 }}>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  mb: 2,
                }}
              >

                {getSectionIcon(title)}

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {title}
                </Typography>

              </Box>

              <Divider sx={{ mb: 3 }} />

              <Box className="markdown-content">

                <ReactMarkdown>

                  {content}

                </ReactMarkdown>

              </Box>

            </CardContent>

          </Card>

        );

      })}

    </Box>

  );

}

export default CrossPaperAnalysis;