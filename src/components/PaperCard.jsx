import {
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Button,
  Divider,
} from "@mui/material";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

function PaperCard({ paper }) {

  const copyCitation = () => {

    const citation =
      `${paper.authors.join(", ")} (${paper.published}). ${paper.title}`;

    navigator.clipboard.writeText(citation);

    alert("Citation copied!");

  };

  return (

    <Card
      elevation={2}
      sx={{
        mb: 3,
        borderRadius: 3,
        transition: "0.25s",
        "&:hover": {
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
            label={`📅 ${paper.published}`}
            color="primary"
            variant="outlined"
          />

          <Chip
            label={`🆔 ${paper.paper_id}`}
            variant="outlined"
          />

        </Stack>

        {paper.summary && (

          <Typography
            sx={{
              mb: 2,
            }}
          >
            {paper.summary}
          </Typography>

        )}

        <Divider sx={{ mb: 2 }} />

        <Stack
          direction="row"
          spacing={2}
        >

          <Button
            variant="contained"
            startIcon={<OpenInNewIcon />}
            href={`https://arxiv.org/abs/${paper.paper_id}`}
            target="_blank"
          >
            View Paper
          </Button>

          <Button
            variant="outlined"
            startIcon={<ContentCopyIcon />}
            onClick={copyCitation}
          >
            Copy Citation
          </Button>

        </Stack>

      </CardContent>

    </Card>

  );

}

export default PaperCard;