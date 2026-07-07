import {
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import ReactMarkdown from "react-markdown";

// Icons
import PushPinIcon from "@mui/icons-material/PushPin";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import BalanceIcon from "@mui/icons-material/Balance";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArticleIcon from "@mui/icons-material/Article";

const getSectionIcon = (title) => {

    const t = title.toLowerCase();

    if (t.includes("introduction"))
        return <PushPinIcon sx={{ fontSize: 30 }} color="primary" />;

    if (t.includes("paper"))
        return <MenuBookIcon sx={{ fontSize: 30 }} color="primary" />;

    if (t.includes("comparative"))
        return <BalanceIcon sx={{ fontSize: 30 }} color="primary" />;

    if (t.includes("trend"))
        return <TrendingUpIcon sx={{ fontSize: 30 }} color="success" />;

    if (t.includes("challenge"))
        return <WarningAmberIcon sx={{ fontSize: 30 }} color="warning" />;

    if (t.includes("future"))
        return <RocketLaunchIcon sx={{ fontSize: 30 }} color="secondary" />;

    if (t.includes("conclusion"))
        return <CheckCircleIcon sx={{ fontSize: 30 }} color="success" />;

    return <ArticleIcon sx={{ fontSize: 30 }} color="primary" />;
};

function LiteratureReview({

    review,

    papers = 0,

    chunks = 0,

}) {

    if (!review) return null;
    console.log(review);
    const sections = review.split("\n## ").filter(Boolean);

    return (

        <Box
            sx={{
                mx: "auto",
            }}
        >

            {/* Hero Header */}

            <Card
                elevation={0}
                sx={{
                    mb: 4,
                    borderRadius: 4,
                    background: "linear-gradient(135deg,#2563EB,#1E40AF)",
                    color: "white",
                }}
            >

                <CardContent sx={{ p: 5 }}>

                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        📚 Literature Review
                    </Typography>

                    <Typography
                        sx={{
                            mt: 2,
                            opacity: .95,
                            fontSize: 18,
                        }}
                    >
                        AI-generated review synthesized from indexed
                        scientific literature.
                    </Typography>

                    {/* <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
          >

            <Chip
              label={`${papers} Papers`}
              sx={{
                bgcolor: "white",
              }}
            />

            <Chip
              label={`${chunks} Chunks`}
              sx={{
                bgcolor: "white",
              }}
            />

            <Chip
              label="Multi-Agent RAG"
              sx={{
                bgcolor: "white",
              }}
            />

          </Stack> */}

                </CardContent>

            </Card>

            {/* Sections */}

            {sections.map((section, index) => {

                const lines = section.split("\n");

                const title = lines[0]
                    .replace(/^#+\s*/, "")          // Remove ## and spaces
                    .replace(/^\d+(\.\d+)?\s*/, "") // Remove 1. or 2.1
                    .replace(/^\.\s*/, "")          // Remove leading "."
                    .trim();
                const content = lines.slice(1).join("\n").trim();

                return (

                    <Card
                        key={index}
                        elevation={0}
                        sx={{

                            mb: 4,

                            borderRadius: 4,

                            background: "#FCFCFD",

                            borderLeft: "6px solid #2563EB",

                            borderTop: "1px solid #E5E7EB",

                            borderRight: "1px solid #E5E7EB",

                            borderBottom: "1px solid #E5E7EB",

                            transition: "0.25s",

                            "&:hover": {

                                boxShadow: 6,

                                transform: "translateY(-3px)",

                            },

                        }}
                    >

                        <CardContent>

                            <Box

                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    mb: 2,
                                }}

                            >

                                {getSectionIcon(title)}

                                <Typography

                                    variant="h4"

                                    fontWeight={700}

                                >

                                    {title}

                                </Typography>

                            </Box>

                            <Divider
                                sx={{
                                    mb: 3,
                                    opacity: 0.4,
                                }}
                            />

                            <ReactMarkdown

                                components={{

                                    p: ({ children }) => (

                                        <Typography

                                            paragraph

                                            sx={{

                                                fontSize: 17,

                                                lineHeight: 2.0,

                                                color: "#374151",

                                            }}

                                        >

                                            {children}

                                        </Typography>

                                    ),

                                    li: ({ children }) => (

                                        <li>

                                            <Typography

                                                sx={{

                                                    fontSize: 16,

                                                    mb: 1,

                                                    lineHeight: 1.9,

                                                }}

                                            >

                                                {children}

                                            </Typography>

                                        </li>

                                    ),

                                    strong: ({ children }) => (

                                        <Typography

                                            component="span"

                                            fontWeight="bold"

                                        >

                                            {children}

                                        </Typography>

                                    ),

                                }}

                            >

                                {content}

                            </ReactMarkdown>

                        </CardContent>

                    </Card>

                );

            })}

        </Box>

    );

}

export default LiteratureReview;