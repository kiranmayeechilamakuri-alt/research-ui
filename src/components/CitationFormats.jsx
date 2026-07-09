import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Paper,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function CitationFormats({ papers }) {

  if (!papers || papers.length === 0) return null;

  const ieee = papers.map((paper, index) =>
    `[${index + 1}] ${paper.authors.join(", ")}, "${paper.title}," ${paper.published}.`
  );

  const apa = papers.map(
    (paper) =>
      `${paper.authors.join(", ")} (${paper.published}). ${paper.title}.`
  );

  const mla = papers.map(
    (paper) =>
      `${paper.authors.join(", ")}. "${paper.title}." ${paper.published}.`
  );

  const chicago = papers.map(
    (paper) =>
      `${paper.authors.join(", ")}. "${paper.title}." ${paper.published}.`
  );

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

          <Typography fontWeight="bold">
            📑 Citation Formats
          </Typography>

        </AccordionSummary>

        <AccordionDetails>

          <Accordion>

            <AccordionSummary expandIcon={<ExpandMoreIcon />}>

              IEEE

            </AccordionSummary>

            <AccordionDetails>

              {ieee.map((c, i) => (

                <Typography key={i} sx={{ mb: 2 }}>

                  {c}

                </Typography>

              ))}

            </AccordionDetails>

          </Accordion>

          <Accordion>

            <AccordionSummary expandIcon={<ExpandMoreIcon />}>

              APA

            </AccordionSummary>

            <AccordionDetails>

              {apa.map((c, i) => (

                <Typography key={i} sx={{ mb: 2 }}>

                  {c}

                </Typography>

              ))}

            </AccordionDetails>

          </Accordion>

          <Accordion>

            <AccordionSummary expandIcon={<ExpandMoreIcon />}>

              MLA

            </AccordionSummary>

            <AccordionDetails>

              {mla.map((c, i) => (

                <Typography key={i} sx={{ mb: 2 }}>

                  {c}

                </Typography>

              ))}

            </AccordionDetails>

          </Accordion>

          <Accordion>

            <AccordionSummary expandIcon={<ExpandMoreIcon />}>

              Chicago

            </AccordionSummary>

            <AccordionDetails>

              {chicago.map((c, i) => (

                <Typography key={i} sx={{ mb: 2 }}>

                  {c}

                </Typography>

              ))}

            </AccordionDetails>

          </Accordion>

        </AccordionDetails>

      </Accordion>

    </Paper>

  );

}

export default CitationFormats;