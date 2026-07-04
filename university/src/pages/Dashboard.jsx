import {
  Typography,
  Box,
} from "@mui/material";

import Layout from "../components/Layout";
import DashboardCards from "../components/DashboardCards";

function Dashboard() {
  return (
    <Layout>
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
      >
        Dashboard
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Welcome to your semester planner.
      </Typography>

      <DashboardCards />

    </Layout>
  );
}

export default Dashboard;