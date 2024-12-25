import { createTheme } from "@mui/material/styles";

const FontTheme = createTheme({
  palette: {
    // mode: 'dark',
  },
    typography: {
      fontFamily: [
        "PingFang SC",
        "Microsoft YaHei",
        "Helvetica Neue",
        "Arial",
        "sans-serif",
      ].join(","),
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily: "PingFang SC, Microsoft YaHei, Arial, sans-serif",
            // fontWeight:"bold",
          },
          p: {
            fontFamily: "PingFang SC, Microsoft YaHei, Arial, sans-serif",
            // fontWeight:"bold",
          },
          span: {
            fontFamily: "PingFang SC, Microsoft YaHei, Arial, sans-serif",
            // fontWeight:"bold",
          },
          
        },
      },
    },
  });
  
  export default FontTheme;
  