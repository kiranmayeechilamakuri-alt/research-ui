import {
  Card,
  CardContent,
  Grid,
  Typography,
  Box,
} from "@mui/material";

import DescriptionIcon from "@mui/icons-material/Description";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import SourceIcon from "@mui/icons-material/Source";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function DashboardCards({ result }) {

  if (!result) return null;

  const cards = [

    {
      title: "Papers",
      value: result.papers.length,
      icon: <DescriptionIcon sx={{ fontSize: 42, color: "#2563EB" }} />,
      background: "#FFFFFF",
      border: "#E5E7EB",
    },

    {
      title: "Chunks",
      value: result.total_chunks,
      icon: <LibraryBooksIcon sx={{ fontSize: 42, color: "#2563EB" }} />,
      background: "#FFFFFF",
      border: "#E5E7EB",
    },

    {
      title: "Sources",
      value: result.review_sources.length,
      icon: <SourceIcon sx={{ fontSize: 42, color: "#2563EB" }} />,
      background: "#FFFFFF",
      border: "#E5E7EB",
    },

    {
      title: "Status",
      value: "Completed",
      icon: <CheckCircleIcon sx={{ fontSize: 42, color: "#16A34A" }} />,
      background: "#F0FDF4",
      border: "#BBF7D0",
    },

  ];

  return (



      <Grid
        container
        spacing={3}
      >

        {cards.map((card) => (

          <Grid
            size={{ xs: 12, sm: 6, md: 3 }}
            key={card.title}
          >

            <Card
              elevation={0}
              sx={{

                height: 180,

                width: "100%",

                borderRadius: 4,

                border: `1px solid ${card.border}`,

                bgcolor: card.background,

                transition: "0.25s",

                "&:hover": {

                  transform: "translateY(-4px)",

                  boxShadow: 6,

                },

              }}
            >

              <CardContent

                sx={{

                  height: "100%",

                  display: "flex",

                  flexDirection: "column",

                  justifyContent: "center",

                  alignItems: "center",

                  textAlign: "center",

                }}

              >

                {card.icon}

                <Typography

                  variant="body1"

                  color="text.secondary"

                  sx={{ mt: 2 }}

                >

                  {card.title}

                </Typography>

                <Typography

                  variant="h3"

                  fontWeight={700}

                  sx={{ mt: 1 }}

                >

                  {card.value}

                </Typography>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>


  );

}

export default DashboardCards;