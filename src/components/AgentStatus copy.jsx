import { useEffect, useState } from "react";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import StorageIcon from "@mui/icons-material/Storage";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

import {
  Card,
  CardContent,
  Typography,
  Stack,
  Chip
} from "@mui/material";

const initial = {
  "Search Agent": "Waiting",
  "PDF Parser": "Waiting",
  "Vector Store": "Waiting",
  "Literature Review": "Waiting",
  "Cross Paper": "Waiting",
  "Research Gap": "Waiting",
  "Pipeline": "Waiting"
};

const getChipColor = (status) => {

  if (status.includes("Completed"))
    return "success";

  if (status.includes("Running"))
    return "warning";

  if (status.includes("Embedding"))
    return "info";

  return "default";
};

const getIcon = (status) => {

    if (status.includes("Completed"))
        return <CheckCircleIcon fontSize="small" />;

    if (status.includes("Running"))
        return (
            <AutorenewIcon
                fontSize="small"
                className="spin"
            />
        );

    if (status.includes("Embedding"))
        return <StorageIcon fontSize="small" />;

    return <HourglassEmptyIcon fontSize="small" />;
};

export default function AgentStatus() {

  const [status, setStatus] = useState(initial);

  useEffect(() => {

    const es = new EventSource("http://localhost:8000/status");

    es.onopen = () => {
      console.log("SSE Connected");
    };

    es.onerror = (e) => {
      console.log("SSE Error", e);
    };

    es.onmessage = (event) => {

      console.log("EVENT RECEIVED:", event.data);

      const data = JSON.parse(event.data);

      setStatus(prev => {

        console.log("Updating", data.agent, data.status);

        return {

          ...prev,

          [data.agent]: data.status

        };

      });

    };

    return () => es.close();

  }, []);

  return (

    <Card elevation={2}>

      <CardContent>

        <Typography variant="h6" mb={2}>

          Pipeline Status

        </Typography>

        <Stack spacing={2}>

          {

            Object.entries(status).map(([agent, value]) => (

              <Stack
                key={agent}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >

                <Typography>

                  {agent}

                </Typography>

                <Chip
  icon={getIcon(value)}
  label={value}
  color={getChipColor(value)}
  variant="filled"
/>
              </Stack>

            ))

          }

        </Stack>

      </CardContent>

    </Card>

  );

}