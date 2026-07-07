import { Card, CardContent, Typography, Divider } from "@mui/material";
import ReactMarkdown from "react-markdown";

function LiteratureReview({ review }) {

  if (!review) return null;

  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
      }}
    >
      <CardContent>

        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          📚 Literature Review
        </Typography>

        <Divider sx={{ mb: 3 }} />
<Box className="markdown-content">
        <ReactMarkdown
          components={{

            h1: ({ children }) => (
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ mt: 5, mb: 2 }}
              >
                {children}
              </Typography>
            ),

            h2: ({ children }) => (
              <Typography
                variant="h5"
                fontWeight="bold"
                sx={{
                  mt: 4,
                  mb: 2,
                  color: "#1565c0",
                }}
              >
                {children}
              </Typography>
            ),

            h3: ({ children }) => (
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ mt: 3 }}
              >
                {children}
              </Typography>
            ),

            p: ({ children }) => (
              <Typography
                sx={{
                  lineHeight: 1.9,
                  mb: 2,
                  color: "#444",
                }}
              >
                {children}
              </Typography>
            ),

            li: ({ children }) => (
              <li>
                <Typography
                  sx={{
                    mb: 1,
                  }}
                >
                  {children}
                </Typography>
              </li>
            ),

          }}
        >
          {review}
        </ReactMarkdown>
</Box>
      </CardContent>
    </Card>
  );
}

export default LiteratureReview;