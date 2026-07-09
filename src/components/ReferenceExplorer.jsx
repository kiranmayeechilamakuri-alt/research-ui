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
import CitationFormats from "./CitationFormats";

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
                            sx={{ fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif", marginLeft: 5 }}
                        >

                            {paper.authors.join(", ")}

                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            mb={2}
                            sx={{ fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif", marginLeft: 4.5, marginTop: 2, marginBottom: 2  }}
                        >

                            <Chip
                                label={paper.published}
                            />

                            <Chip
                                label={paper.paper_id}
                            />

                        </Stack>

                        <Typography
                            sx={{
                                lineHeight: 1.9,
                                mb: 3,
                                fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
                                marginLeft: 5,
                            }}
                        >

                            {paper.summary}

                        </Typography>

                        <Button

                            variant="contained"

                            href={`https://arxiv.org/abs/${paper.paper_id}`}

                            target="_blank"

                            startIcon={<OpenInNewIcon />}
                            sx={{ fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif", marginLeft: 5 }}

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