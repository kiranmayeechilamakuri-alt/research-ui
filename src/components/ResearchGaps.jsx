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

            {/* ================= Sections ================= */}
            {
                sections.map((section, index) => {

                    //const lines = section.trim().split("\n");

                    const title = section.title;

                    const content = section.content;

                    return (

                        <Card
                            key={index}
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
                                        sx={{
                                            fontWeight: 700,
                                        }}
                                    >
                                        {title}
                                    </Typography>

                                </Box>

                                <Divider sx={{ mb: 3 }} />

                                <Box className="markdown-content">

                                    <ReactMarkdown>

                                        {content.replace(/\t/g, "")}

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