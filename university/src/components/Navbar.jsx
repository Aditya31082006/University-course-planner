import { AppBar, Toolbar, Typography } from "@mui/material";

function Navbar() {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={1}
    >
      <Toolbar>

        <Typography
          variant="h5"
          sx={{ fontWeight: "bold" }}
        >
          University Course Planner
        </Typography>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;