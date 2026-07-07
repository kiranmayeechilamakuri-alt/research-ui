import { useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  TextField,
  Typography,
  Button,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

function PaperExplorer({ papers }) {

  const [search, setSearch] = useState("");

  if (!papers) return null;

  const filtered = papers.filter((paper) => {

    const q = search.toLowerCase();

    return (
      paper.title.toLowerCase().includes(q) ||
      paper.authors.join(", ").toLowerCase().includes(q)
    );

  });

  return (

    <Box>

      <TextField

        fullWidth

        placeholder="Search papers by title or author..."

        value={search}

        onChange={(e) => setSearch(e.target.value)}

        InputProps={{
          startAdornment: <SearchIcon sx={{ mr: 1 }} />,
        }}

        sx={{ mb: 3 }}

      />

      <Grid container spacing={3}>

        {filtered.map((paper) => (

          <Grid item xs={12} md={6} key={paper.paper_id}>

            <Card

              elevation={2}

              sx={{

                borderRadius: 3,

                height: "100%",

                transition: "0.25s",

                "&:hover": {

                  transform: "translateY(-4px)",

                  boxShadow: 8,

                },

              }}

            >

              <CardContent>

                <Typography

                  variant="h6"

                  fontWeight="bold"

                  gutterBottom

                >

                  {paper.title}

                </Typography>

                <Typography

                  color="text.secondary"

                >

                  {paper.authors.join(", ")}

                </Typography>

                <Stack

                  direction="row"

                  spacing={1}

                  mt={2}

                  mb={2}

                >

                  <Chip

                    label={paper.published}

                    color="primary"

                    size="small"

                  />

                  <Chip

                    label={paper.paper_id}

                    variant="outlined"

                    size="small"

                  />

                </Stack>

                {paper.summary && (

                  <Typography

                    sx={{

                      mb: 3,

                    }}

                  >

                    {paper.summary}

                  </Typography>

                )}

                <Button

                  variant="contained"

                  startIcon={<OpenInNewIcon />}

                  href={`https://arxiv.org/abs/${paper.paper_id}`}

                  target="_blank"

                >

                  View Paper

                </Button>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>

  );

}

export default PaperExplorer;