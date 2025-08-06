// theme/theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#f2f2f2",
    },
    secondary: {
      main: "#f2f2f2",
    },
  },
  zIndex: {
    drawer: 1200, 
  },
});

export default theme;
