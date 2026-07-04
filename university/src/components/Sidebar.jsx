import {
  Drawer,
  Toolbar,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AnalyticsIcon from "@mui/icons-material/Analytics";

const drawerWidth = 240;

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          background: "#1565C0",
          color: "white",
        },
      }}
    >
      <Toolbar
        sx={{
          fontSize: 22,
          fontWeight: "bold",
        }}
      >
        Planner
      </Toolbar>

      <List>

        {/* Dashboard */}
        <ListItem disablePadding>
          <ListItemButton component={NavLink} to="/">
            <ListItemIcon sx={{ color: "white" }}>
              <DashboardIcon />
            </ListItemIcon>

            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>

        {/* Courses */}
        <ListItem disablePadding>
          <ListItemButton component={NavLink} to="/courses">
            <ListItemIcon sx={{ color: "white" }}>
              <MenuBookIcon />
            </ListItemIcon>

            <ListItemText primary="Courses" />
          </ListItemButton>
        </ListItem>

        {/* Timetable */}
        <ListItem disablePadding>
          <ListItemButton component={NavLink} to="/timetable">
            <ListItemIcon sx={{ color: "white" }}>
              <CalendarMonthIcon />
            </ListItemIcon>

            <ListItemText primary="Timetable" />
          </ListItemButton>
        </ListItem>

        {/* Summary */}
        <ListItem disablePadding>
          <ListItemButton component={NavLink} to="/summary">
            <ListItemIcon sx={{ color: "white" }}>
              <AnalyticsIcon />
            </ListItemIcon>

            <ListItemText primary="Summary" />
          </ListItemButton>
        </ListItem>

      </List>
    </Drawer>
  );
}

export default Sidebar;