import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Paper,
  Box,
  Chip,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function CitationFormats({ papers }) {
  if (!papers || papers.length === 0) return null;

  // IEEE
  const ieee = papers.map((paper, index) =>
    `[${index + 1}] ${paper.authors.join(", ")}, "${paper.title}," ${
      paper.journal || ""
    }, ${paper.published}.`
  );

  // APA
  const apa = papers.map(
    (paper) =>
      `${paper.authors.join(", ")} (${paper.published}). ${paper.title}. ${
        paper.journal || ""
      }.`
  );

  // MLA
  const mla = papers.map(
    (paper) =>
      `${paper.authors.join(", ")}. "${paper.title}." ${
        paper.journal || ""
      }, ${paper.published}.`
  );

  // Chicago
  const chicago = papers.map(
    (paper) =>
      `${paper.authors.join(", ")}. "${paper.title}." ${
        paper.journal || ""
      } (${paper.published}).`
  );

  // Vancouver
  const vancouver = papers.map((paper, index) => {
    return `${index + 1}. ${paper.authors.join(", ")}. ${paper.title}. ${
      paper.journal || ""
    }. ${paper.published}.`;
  });

  // Harvard
  const harvard = papers.map(
    (paper) =>
      `${paper.authors.join(", ")} (${paper.published}) '${paper.title}', ${
        paper.journal || ""
      }.`
  );

  const styles = [
    { name: "IEEE", data: ieee },
    { name: "APA", data: apa },
    { name: "MLA", data: mla },
    { name: "Chicago", data: chicago },
    { name: "Vancouver", data: vancouver },
    { name: "Harvard", data: harvard },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        mb: 4,
        borderRadius: 4,
        border: "1px solid #E5E7EB",
      }}
    >
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            width="100%"
            mr={2}
          >
            <Typography fontWeight="bold">
              📑 Citation Styles
            </Typography>

            <Chip
              label={`${papers.length} Papers`}
              color="primary"
              size="small"
            />
          </Box>
        </AccordionSummary>

        <AccordionDetails>
          {styles.map((style) => (
            <Accordion key={style.name}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={600}>
                  {style.name}
                </Typography>
              </AccordionSummary>

              <AccordionDetails>
                {style.data.map((citation, index) => (
                  <Paper
                    key={index}
                    variant="outlined"
                    sx={{
                      p: 2,
                      mb: 2,
                      borderRadius: 2,
                      backgroundColor: "#FAFAFA",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        whiteSpace: "pre-wrap",
                        lineHeight: 1.8,
                      }}
                    >
                      {citation}
                    </Typography>
                  </Paper>
                ))}
              </AccordionDetails>
            </Accordion>
          ))}
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

export default CitationFormats;