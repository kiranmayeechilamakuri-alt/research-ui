// import {
//     Box,
//     Card,
//     CardContent,
//     Chip,
//     Divider,
//     Stack,
//     Typography,
// } from "@mui/material";

// import ReactMarkdown from "react-markdown";

// function ResearchReport({

//     title,

//     subtitle,

//     heroColor,

//     accentColor,

//     chips = [],

//     content,

//     getSectionIcon

// }) {

//     if (!content) return null;

//     // split on ## headings
//     const sections = content
//         .split(/\n(?=#{1,6}\s)/)
//         .filter(Boolean);

//     return (

//         <Box
//             sx={{
//                 maxWidth: "1200px",
//                 mx: "auto"
//             }}
//         >

//             {/* HERO */}

//             <Card

//                 elevation={0}

//                 sx={{

//                     mb: 4,

//                     borderRadius: 4,

//                     background: heroColor,

//                     color: "white"

//                 }}

//             >

//                 <CardContent>

//                     <Typography

//                         variant="h3"

//                         fontWeight="bold"

//                     >

//                         {title}

//                     </Typography>

//                     <Typography

//                         sx={{

//                             mt: 1,

//                             mb: 3,

//                             opacity: .95

//                         }}

//                     >

//                         {subtitle}

//                     </Typography>

//                     <Stack

//                         direction="row"

//                         spacing={2}

//                         flexWrap="wrap"

//                     >

//                         {chips.map((chip, index) => (

//                             <Chip

//                                 key={index}

//                                 label={chip}

//                                 sx={{

//                                     bgcolor: "white"

//                                 }}

//                             />

//                         ))}

//                     </Stack>

//                 </CardContent>

//             </Card>

//             {/* Sections */}

//             {sections.map((section, index) => {

//                 const lines = section.split("\n");
//                 console.log(sections);
//                 const sectionTitle = lines[0]
//                     .replace(/^#+/, "")
//                     .replace(/^\d+(\.\d+)?\s*/, "")
//                     .trim();

//                 const markdown = lines.slice(1).join("\n");

//                 return (

//                     <Card

//                         key={index}

//                         elevation={0}

//                         sx={{

//                             mb: 4,

//                             borderRadius: 4,

//                             background: "#FCFCFD",

//                             borderLeft: "8px solid ${accentColor}",

//                             borderTop: "1px solid #E5E7EB",

//                             borderRight: "1px solid #E5E7EB",

//                             borderBottom: "1px solid #E5E7EB",

//                             transition: "0.25s",

//                             "&:hover": {

//                                 transform: "translateY(-3px)",

//                                 boxShadow: 6

//                             }

//                         }}

//                     >

//                         <CardContent>

//                             <Box

//                                 display="flex"

//                                 alignItems="center"

//                                 gap={2}

//                                 mb={2}

//                             >

//                                 {getSectionIcon(sectionTitle)}

//                                 <Typography

//                                     variant="h5"

//                                     fontWeight="bold"

//                                 >

//                                     {sectionTitle}

//                                 </Typography>

//                             </Box>

//                             <Divider

//                                 sx={{

//                                     mb: 3,

//                                     opacity: .4

//                                 }}

//                             />

//                             <ReactMarkdown

//                                 components={{

//                                     p: ({ children }) => (

//                                         <Typography

//                                             paragraph

//                                             sx={{

//                                                 fontSize: 17,

//                                                 lineHeight: 2

//                                             }}

//                                         >

//                                             {children}

//                                         </Typography>

//                                     ),

//                                     li: ({ children }) => (

//                                         <li>

//                                             <Typography

//                                                 sx={{

//                                                     mb: 1,

//                                                     lineHeight: 1.8

//                                                 }}

//                                             >

//                                                 {children}

//                                             </Typography>

//                                         </li>

//                                     ),

//                                     strong: ({ children }) => (

//                                         <Typography

//                                             component="span"

//                                             fontWeight="bold"

//                                         >

//                                             {children}

//                                         </Typography>

//                                     )

//                                 }}

//                             >

//                                 {markdown}

//                             </ReactMarkdown>

//                         </CardContent>

//                     </Card>

//                 )

//             })}

//         </Box>

//     )

// }

// export default ResearchReport;

function ResearchReport() {
  return (
    <div
      style={{
        padding: "30px",
        background: "yellow",
        fontSize: "30px",
      }}
    >
      ResearchReport Working
    </div>
  );
}

export default ResearchReport;