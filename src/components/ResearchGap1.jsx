import {
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    Stack,
    Typography
} from "@mui/material";

import ReactMarkdown from "react-markdown";

import SearchOffIcon from "@mui/icons-material/SearchOff";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import ScienceIcon from "@mui/icons-material/Science";
import { parseMarkdownSections } from "../utils/markdownParser";

const getIcon = (title) => {

    const t = title.toLowerCase();

    if (t.includes("gap"))
        return <SearchOffIcon color="warning" sx={{ fontSize: 32 }} />;

    if (t.includes("challenge"))
        return <WarningAmberIcon color="warning" sx={{ fontSize: 32 }} />;

    if (t.includes("future"))
        return <RocketLaunchIcon color="secondary" sx={{ fontSize: 32 }} />;

    if (t.includes("recommend"))
        return <LightbulbIcon color="success" sx={{ fontSize: 32 }} />;

    return <ScienceIcon color="primary" sx={{ fontSize: 32 }} />;

};

function ResearchGaps({ gaps }) {

    if (!gaps) return null;

    const sections = parseMarkdownSections(gaps);

    return (

        <Box sx={{ mx: "auto" }}>

            <Card
                elevation={0}
                sx={{
                    mb: 4,
                    borderRadius: 4,
                    background: "linear-gradient(135deg,#EA580C,#C2410C)",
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

                        💡 Research Gaps

                    </Typography>

                    <Typography
                        sx={{
                            mt: 2,
                            opacity: .95,
                            fontSize: 18,
                        }}
                    >
                        AI-generated identification of unexplored opportunities and future research directions.

                    </Typography>

                    {/* <Stack direction="row" spacing={2}>

                        <Chip label="Gap Detection" sx={{ bgcolor: "white" }} />

                        <Chip label="Future Directions" sx={{ bgcolor: "white" }} />

                        <Chip label="AI Generated" sx={{ bgcolor: "white" }} />

                    </Stack> */}

                </CardContent>

            </Card>

            {
                sections.map((section, index) => {

                    const lines = section.trim().split("\n");

                    let title = "";
                    let content = "";

                    if (lines[0].startsWith("##") || lines[0].startsWith("###")) {

                        title = lines[0]
                            .replace(/^#+\s*/, "")
                            .trim();

                        content = lines.slice(1).join("\n");

                    }
                    else if (/^\d+\./.test(lines[0])) {

                        title = lines[0]
                            .replace(/^\d+\.\s*/, "")
                            .replace(/\*\*/g, "")
                            .replace(/:$/, "")
                            .trim();

                        content = lines.slice(1).join("\n");

                    }
                    else if (lines[0].startsWith("-")) {

                        title = lines[0].replace(/^-\s*/, "");

                        content = lines.slice(1).join("\n");

                    }
                    else {

                        title = "Research Gap";

                        content = section;

                    }

                    return (

                        <Card
                            elevation={0}
                            sx={{
                                mb: 4,
                                borderRadius: 4,
                                borderLeft: "8px solid #EA580C",
                                borderTop: "1px solid #E5E7EB",
                                borderRight: "1px solid #E5E7EB",
                                borderBottom: "1px solid #E5E7EB",
                                background: "#FCFCFD",
                                transition: "0.25s",
                                "&:hover": {
                                    transform: "translateY(-3px)",
                                    boxShadow: 6
                                }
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

                                    {getIcon(title)}

                                    <Typography
                                        variant="h5"
                                        fontWeight="bold"
                                    >

                                        {title}

                                    </Typography>

                                </Box>

                                <Divider sx={{ my: 2 }} />

                                <Box className="markdown-content">

                                    <ReactMarkdown
                                        components={{

                                            p: ({ children }) => (
                                                <Typography
                                                    sx={{
                                                        fontSize: 17,
                                                        lineHeight: 2,
                                                        color: "#374151",
                                                        mb: 2,
                                                    }}
                                                >
                                                    {children}
                                                </Typography>
                                            ),

                                            h1: ({ children }) => (
                                                <Typography
                                                    variant="h4"
                                                    sx={{
                                                        fontWeight: 700,
                                                        mt: 4,
                                                        mb: 2,
                                                    }}
                                                >
                                                    {children}
                                                </Typography>
                                            ),

                                            h2: ({ children }) => (
                                                <Typography
                                                    variant="h5"
                                                    sx={{
                                                        fontWeight: 700,
                                                        mt: 3,
                                                        mb: 2,
                                                    }}
                                                >
                                                    {children}
                                                </Typography>
                                            ),

                                            h3: ({ children }) => (
                                                <Typography
                                                    variant="h6"
                                                    sx={{
                                                        fontWeight: 700,
                                                        mt: 3,
                                                        mb: 1.5,
                                                    }}
                                                >
                                                    {children}
                                                </Typography>
                                            ),

                                            ul: ({ children }) => (
                                                <Box
                                                    component="ul"
                                                    sx={{
                                                        pl: 3,
                                                        my: 2,
                                                    }}
                                                >
                                                    {children}
                                                </Box>
                                            ),

                                            ol: ({ children }) => (
                                                <Box
                                                    component="ol"
                                                    sx={{
                                                        pl: 3,
                                                        my: 2,
                                                    }}
                                                >
                                                    {children}
                                                </Box>
                                            ),

                                            li: ({ children }) => (
                                                <Typography
                                                    component="li"
                                                    sx={{
                                                        mb: 1.2,
                                                        lineHeight: 1.8,
                                                        color: "#374151",
                                                    }}
                                                >
                                                    {children}
                                                </Typography>
                                            ),

                                            strong: ({ children }) => (
                                                <Typography
                                                    component="span"
                                                    sx={{
                                                        fontWeight: 700,
                                                        color: "#111827",
                                                    }}
                                                >
                                                    {children}
                                                </Typography>
                                            ),

                                        }}
                                    >
                                        {content}
                                    </ReactMarkdown>

                                </Box>

                            </CardContent>

                        </Card>

                    )

                })
            }

        </Box >

    )

}

export default ResearchGaps;