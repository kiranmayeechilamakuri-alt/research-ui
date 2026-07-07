import {
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const agents = [
  "Search Agent",
  "PDF Parser",
  "Vector Store",
  "Literature Review",
  "Cross Paper",
  "Research Gap",
  "RAG Assistant",
];

function AgentStatus() {

  return (

    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
        height: "100%",
      }}
    >

      <CardContent>

        <Typography
          variant="h6"
          gutterBottom
        >
          ⚙ Pipeline Status
        </Typography>

        <List>

          {agents.map((agent) => (

            <ListItem key={agent}>

              <ListItemIcon>

                <CheckCircleIcon color="success" />

              </ListItemIcon>

              <ListItemText primary={agent} />

            </ListItem>

          ))}

        </List>

      </CardContent>

    </Card>

  );

}

export default AgentStatus;