import { Tabs, Tab, Box } from "@mui/material";

import { useState } from "react";

import ResearchReport from "./reports/ResearchReport";
import ReferenceExplorer from "./ReferenceExplorer";

import literatureIcons from "./reports/literatureIcons";
import crossPaperIcons from "./reports/crossPaperIcons";
import gapIcons from "./reports/gapIcons";

function ResultTabs({ result }) {
  
  const [value, setValue] = useState(0);
  if (!result) return null;
  return (

    <Box sx={{ mt: 4 }}>

      <Tabs
        value={value}
        onChange={(e, newValue) => setValue(newValue)}
        variant="fullWidth"
      >
        <Tab label="📚 Literature Review" />
        <Tab label="🧠 Cross-Paper Analysis" />
        <Tab label="💡 Research Gaps" />
        <Tab label="📖 References" />
      </Tabs>

      <Box sx={{ mt: 4 }}>

        {/* ===================================================== */}
        {/* Literature Review */}
        {/* ===================================================== */}

        {value === 0 && (

          <ResearchReport

            title="📚 Literature Review"

            subtitle="AI-generated review synthesized from indexed scientific literature."

            heroColor="linear-gradient(135deg,#2563EB,#1E40AF)"

            accentColor="#2563EB"

            chips={[
              `${result.papers?.length || 0} Papers`,
              `${result.total_chunks || 0} Chunks`,
              "Multi-Agent RAG"
            ]}

            content={result.literature_review}

            getSectionIcon={literatureIcons}

          />

        )}

        {/* ===================================================== */}
        {/* Cross Paper */}
        {/* ===================================================== */}

        {value === 1 && (

          <ResearchReport

            title="🧠 Cross-Paper Analysis"

            subtitle="Comparative analysis synthesized across multiple research papers."

            heroColor="linear-gradient(135deg,#7C3AED,#5B21B6)"

            accentColor="#7C3AED"

            chips={[
              `${result.papers?.length || 0} Papers`,
              "Comparative Reasoning",
              "AI Generated"
            ]}

            content={result.cross_paper_analysis}

            getSectionIcon={crossPaperIcons}

          />

        )}

        {/* ===================================================== */}
        {/* Research Gaps */}
        {/* ===================================================== */}

        {value === 2 && (

          <ResearchReport

            title="💡 Research Gaps"

            subtitle="AI-generated identification of research opportunities."

            heroColor="linear-gradient(135deg,#EA580C,#C2410C)"

            accentColor="#EA580C"

            chips={[
              "Gap Detection",
              "Future Research",
              "AI Generated"
            ]}

            content={result.research_gaps}

            getSectionIcon={gapIcons}

          />

        )}

        {/* ===================================================== */}
        {/* References */}
        {/* ===================================================== */}

        {value === 3 && (

          <ReferenceExplorer

            papers={result.papers || []}

          />

        )}

      </Box>

    </Box>

  );

}

export default ResultTabs;