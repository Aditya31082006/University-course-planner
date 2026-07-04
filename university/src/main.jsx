import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme/theme";

import CourseProvider from "./context/CourseContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CourseProvider>
        <App />
      </CourseProvider>
    </ThemeProvider>
  </React.StrictMode>
);