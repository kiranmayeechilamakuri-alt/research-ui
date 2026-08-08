import { useState } from "react";
import {
  Box,
  Tabs,
  Tab,
  Paper,
  Typography,
} from "@mui/material";

import ReactMarkdown from "react-markdown";
import PaperCard from "./PaperCard";
import PaperExplorer from "./PaperExplorer";
import LiteratureReview from "./LiteratureReview";
import CrossPaperAnalysis from "./CrossPaperAnalysis";
import ResearchGaps from "./ResearchGaps";
import ReferenceExplorer from "./ReferenceExplorer";
import CitationFormats from "./CitationFormats";

function ResultTabs({ result }) {

  const [value, setValue] = useState(0);

  if (!result) return null;

  return (

    <Paper
      elevation={0}
      sx={{
        width: "100%",
        borderRadius: 4,
        border: "1px solid #E5E7EB",
        overflow: "hidden",
      }}
    >

      <Tabs
        value={value}
        onChange={(e, newValue) => setValue(newValue)}
        variant="fullWidth"
        sx={{
          borderBottom: "1px solid #E5E7EB",
        }}
      >

        <Tab label="📚 Literature Review" />
        <Tab label="🧠 Cross Paper" />
        <Tab label="💡 Research Gaps" />
        <Tab label="📑 CITATIONS" />
        <Tab label="📖 References" />

      </Tabs>

      <Box sx={{ p: 4, bgcolor: "#FFFFFF", }}>

        {value === 0 && (
          <LiteratureReview
            review={result.literature_review}
            papers={result.papers.length}
            chunks={result.total_chunks}
          />
        )}

        {value === 1 && (

          <CrossPaperAnalysis
            analysis={result.cross_paper_analysis}
            papers={result.papers?.length || 0}
          />

        )}

        {value === 2 && (

          <ResearchGaps
            gaps={result.research_gaps}
          />

        )}

      {value === 3 && (
          <CitationFormats papers={result.papers} />
      )}

        {/* {value === 3 && (

            result.papers.map((paper) => (

                <PaperCard
                    key={paper.paper_id}
                    paper={paper}
                />

            ))

        )} */}

        {value === 4 && (

          <ReferenceExplorer
            papers={result.papers}
          />

        )}

        {/* {value === 3 && (

          result.papers.map((paper, index) => (

            <Paper
              key={index}
              elevation={1}
              sx={{
                p: 2,
                mb: 2,
                borderRadius: 2,
              }}
            >

              <Typography variant="h6">
                {paper.title}
              </Typography>

              <Typography color="text.secondary">
                {paper.authors.join(", ")}
              </Typography>

              <Typography mt={1}>
                Published: {paper.published}
              </Typography>

            </Paper>

          ))

        )} */}

      </Box>

    </Paper>

  );

}

export default ResultTabs;