import { useEffect, useState } from "react";

import {
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Typography,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";

import SearchIcon from "@mui/icons-material/Search";
import DescriptionIcon from "@mui/icons-material/Description";
import StorageIcon from "@mui/icons-material/Storage";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import HubIcon from "@mui/icons-material/Hub";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const steps = [
  "Search Agent",
  "PDF Parser",
  "Vector Store",
  "Literature Review",
  "Cross Paper",
  "Research Gap",
  "Pipeline",
];

const labels = {
  "Search Agent": "Search",
  "PDF Parser": "Parser",
  "Vector Store": "Embedding",
  "Literature Review": "Review",
  "Cross Paper": "Compare",
  "Research Gap": "Research Gap",
  Pipeline: "Ready",
};

const icons = {
  "Search Agent": <SearchIcon />,
  "PDF Parser": <DescriptionIcon />,
  "Vector Store": <StorageIcon />,
  "Literature Review": <MenuBookIcon />,
  "Cross Paper": <HubIcon />,
  "Research Gap": <LightbulbIcon />,
  Pipeline: <CheckCircleIcon />,
};

const initialStatus = {
  "Search Agent": "Waiting",
  "PDF Parser": "Waiting",
  "Vector Store": "Waiting",
  "Literature Review": "Waiting",
  "Cross Paper": "Waiting",
  "Research Gap": "Waiting",
  Pipeline: "Waiting",
};

const ColorConnector = styled(StepConnector)(() => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 26,
  },

  [`& .${stepConnectorClasses.line}`]: {
    height: 4,
    border: 0,
    borderRadius: 10,
    background: "#E5E7EB",
    transition: ".3s",
  },

  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    background: "#2563EB",
  },

  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    background: "#16A34A",
  },
}));

function PipelineIcon(props) {
  const { icon, statusMap } = props;

  const label = steps[Number(icon) - 1];

  const state = statusMap[label] || "Waiting";

  let color = "#9CA3AF";

  if (
    state.includes("Completed") ||
    state.includes("Embeddings Created")
  ) {
    color = "#16A34A";
  } else if (state.includes("Running")) {
    color = "#F59E0B";
  } else if (state.includes("Embedding")) {
    color = "#2563EB";
  }

  return (
    <Box
      sx={{
        width: 52,
        height: 52,
        borderRadius: "50%",
        bgcolor: color,
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: ".3s",
        boxShadow: "0 4px 12px rgba(0,0,0,.15)",
      }}
    >
      {icons[label]}
    </Box>
  );
}

export default function AgentStatus({ buildId }) {

  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {

    // Reset pipeline whenever a new build starts
    setStatus(initialStatus);

    const events = new EventSource(
      "http://localhost:8000/status"
    );

    events.onmessage = (event) => {

      const data = JSON.parse(event.data);

      console.log("STATUS:", data);

      setStatus(prev => ({
        ...prev,
        [data.agent]: data.status
      }));
    };

    events.onerror = (err) => {

      console.log("SSE Closed", err);

    };

    return () => {

      events.close();

    };

  }, [buildId]);

  const activeStep = steps.findIndex(step => {

    const s = status[step];

    return (
      s.includes("Running") ||
      s.includes("Embedding")
    );

  });

  return (

    <Paper
      elevation={0}
      sx={{
        mt: 4,
        p: 4,
        borderRadius: 4,
        border: "1px solid #E5E7EB",
        bgcolor: "#FCFCFD",
      }}
    >

      <Typography
        variant="h5"
        fontWeight={700}
        mb={5}
      >
        🚀 Multi-Agent Pipeline
      </Typography>

      <Stepper
        alternativeLabel
        connector={<ColorConnector />}
        activeStep={
          activeStep === -1
            ? steps.length
            : activeStep
        }
      >

        {steps.map(step => (

          <Step
            key={step}
            completed={
              status[step].includes("Completed") ||
              status[step].includes("Embeddings Created")
            }
          >

            <StepLabel
              StepIconComponent={(props) => (

                <PipelineIcon
                  {...props}
                  statusMap={status}
                />

              )}
            >

              <Typography
                fontWeight={700}
                mt={1}
              >
                {labels[step]}
              </Typography>

            </StepLabel>

          </Step>

        ))}

      </Stepper>

      <Box
        sx={{
          mt: 5,
          display: "grid",
          gridTemplateColumns: `repeat(${steps.length},1fr)`,
          gap: 2,
          textAlign: "center",
        }}
      >

        {steps.map(step => {

          const s = status[step];

          let color = "#64748B";

          if (
            s.includes("Completed") ||
            s.includes("Embeddings Created")
          ) {
            color = "#16A34A";
          }
          else if (s.includes("Running")) {
            color = "#F59E0B";
          }

          return (

            <Typography
              key={step}
              variant="caption"
              sx={{
                color,
                fontWeight: 700,
              }}
            >

              {s}

            </Typography>

          );

        })}

      </Box>

    </Paper>

  );

}