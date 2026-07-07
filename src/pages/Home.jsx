import { useState } from "react";
import { Box, Container } from "@mui/material";

import Header from "../components/Header";
import ResearchSetup from "../components/ResearchSetup";
import DashboardCards from "../components/DashboardCards";
import ResultTabs from "../components/ResultTabs";
import ChatPanel from "../components/ChatPanel";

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

        <Box className="page-section">
          <ResearchSetup setResult={setResult} />
        </Box>

        {result && (
          <>
            <Box className="page-section">
              <DashboardCards result={result} />
            </Box>

            <Box className="page-section">
              <ResultTabs result={result} />
            </Box>

            <Box className="page-section">
              <ChatPanel />
            </Box>
          </>
        )}

      </Container>
    </>
  );
}

export default Home;