import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    Stack,
    Button,
} from "@mui/material";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DescriptionIcon from "@mui/icons-material/Description";

const sourceColor = {
    "arXiv": "error",
    "Europe PMC": "success",
    "PubMed": "info",
    "OpenAlex": "secondary",
    "CORE": "warning",
    "Crossref": "default",
    "Semantic Scholar": "primary"
};

function ReferenceExplorer({ papers }) {

    if (!papers) return null;

    return (

        <Box
            sx={{
                mx: "auto"
            }}
        >

            {/* Header */}

            <Card
                elevation={0}
                sx={{
                    mb: 4,
                    borderRadius: 4,
                    background: "linear-gradient(135deg,#0EA5E9,#0369A1)",
                    color: "white"
                }}
            >

                <CardContent sx={{ p: 5 }}>

                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 700,
                        }}
                    >

                        📖 Research Papers

                    </Typography>

                    <Typography
                        sx={{
                            mt: 2,
                            opacity: .95,
                            fontSize: 18,
                        }}
                    >

                        Indexed scientific papers used for literature synthesis.

                    </Typography>

                    {/* <Chip
                        label={`${papers.length} Papers`}
                        sx={{
                            bgcolor: "white"
                        }}
                    /> */}

                </CardContent>

            </Card>

            {papers.map((paper) => (

                <Card

                    key={paper.paper_id}

                    elevation={0}

                    sx={{

                        mb: 4,

                        borderRadius: 4,

                        borderLeft: "8px solid #7C3AED",

                        border: "1px solid #E5E7EB",

                        overflow: "hidden",

                        transition: ".25s",

                        "&:hover": {

                            transform: "translateY(-3px)",

                            boxShadow: 5,

                        },

                    }}

                >

                    <CardContent sx={{ p: 4 }}>

                        <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            mb={2}
                        >

                            <DescriptionIcon
                                color="primary"
                                sx={{ fontSize: 32 }}
                            />

                            <Typography
                                variant="h5"
                                fontWeight="bold"
                            >

                                {paper.title}

                            </Typography>

                        </Stack>

                        <Typography
                            color="text.secondary"
                            mb={2}
                        >

                            {paper.authors.join(", ")}

                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            mb={2}
                            flexWrap="wrap"
                            useFlexGap
                        >

                            <Chip
                                label={paper.published}
                                color="default"
                                size="small"
                            />

                            <Chip
                                label={paper.source}
                                color="primary"
                                variant="outlined"
                                size="small"
                            />

                            <Chip
                                label={paper.paper_id}
                                variant="outlined"
                                size="small"
                            />

                            {paper.citation_count > 0 && (
                                <Chip
                                    label={`${paper.citation_count} Citations`}
                                    color="success"
                                    variant="outlined"
                                    size="small"
                                />
                            )}

                        </Stack>

                        <Typography
                            sx={{
                                lineHeight: 1.9,
                                mb: 3
                            }}
                        >

                            {paper.summary}

                        </Typography>

                        <Button
                            variant="contained"
                            href={paper.pdf_url || paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            startIcon={<OpenInNewIcon />}
                            disabled={!paper.pdf_url && !paper.url}
                        >
                            View Paper
                        </Button>

                    </CardContent>

                </Card>

            ))}

        </Box>

    )

}

export default ReferenceExplorer;