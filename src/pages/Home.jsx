import { useState } from "react";
import { Box, Container } from "@mui/material";

import Header from "../components/Header";
import ResearchSetup from "../components/ResearchSetup";
import DashboardCards from "../components/DashboardCards";
import ResultTabs from "../components/ResultTabs";
import FloatingChat from "../components/FloatingChat";
import AgentStatus from "../components/AgentStatus";

function Home() {

  const [result, setResult] = useState(null);

  const [showPipeline, setShowPipeline] = useState(false);

  const [buildId, setBuildId] = useState(0);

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

          <ResearchSetup

            setResult={setResult}

            setShowPipeline={setShowPipeline}

            setBuildId={setBuildId}

          />

        </Box>

        {/* Agent Pipeline */}

        {showPipeline && (

          <Box className="page-section">

            <AgentStatus
              buildId={buildId}
            />

          </Box>

        )}

        {/* Dashboard */}

        {result && (

          <>

            <Box className="page-section">

              <DashboardCards
                result={result}
              />

            </Box>

            <Box className="page-section">

              <ResultTabs
                result={result}
              />

            </Box>

          </>

        )}

      </Container>

      {/* Floating Chat */}

      {result && (

        <FloatingChat />

      )}

    </>
  );

}

export default Home;