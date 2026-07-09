import { useState } from "react";
import { Box, Container } from "@mui/material";

import Header from "../components/Header";
import ResearchSetup from "../components/ResearchSetup";
import DashboardCards from "../components/DashboardCards";
import ResultTabs from "../components/ResultTabs";
import FloatingChat from "../components/FloatingChat";

function Home() {

  const [result, setResult] = useState(null);

  return (
    <>
      <Header />

      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1280px",
          mx: "auto",
          py: 4,
        }}
      >

        {/* Research Setup */}
        <Box className="page-section">
          <ResearchSetup setResult={setResult} />
        </Box>

        {/* Results */}
        {result && (
          <>
            <Box className="page-section">
              <DashboardCards result={result} />
            </Box>

            <Box className="page-section">
              <ResultTabs result={result} />
            </Box>
          </>
        )}

      </Container>

      {/* Floating AI Assistant */}
      {result && (
        <FloatingChat />
      )}

    </>
  );
}

export default Home;