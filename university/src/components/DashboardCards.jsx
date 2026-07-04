import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const cards = [
  {
    title: "Total Courses",
    value: 5,
    icon: <MenuBookIcon fontSize="large" />,
    color: "#1976d2",
  },
  {
    title: "Total Credits",
    value: 18,
    icon: <SchoolIcon fontSize="large" />,
    color: "#2e7d32",
  },
  {
    title: "Weekly Classes",
    value: 24,
    icon: <AccessTimeIcon fontSize="large" />,
    color: "#ed6c02",
  },
  {
    title: "Conflicts",
    value: 1,
    icon: <WarningAmberIcon fontSize="large" />,
    color: "#d32f2f",
  },
];

function DashboardCards() {
  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card.title}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 4,
            }}
          >
            <CardContent>
              <Typography color="text.secondary">
                {card.title}
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                mt={1}
              >
                {card.value}
              </Typography>

              <Typography
                sx={{
                  color: card.color,
                  mt: 2,
                }}
              >
                {card.icon}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default DashboardCards;