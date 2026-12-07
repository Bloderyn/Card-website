import { createTheme, MantineProvider } from "@mantine/core";
import { createRoot } from "react-dom/client";
import "@mantine/core/styles.css";
import App from "./App.jsx";
import "./style.css";

const theme = createTheme({
  primaryColor: "mulberry",
  colors: {
    mulberry: [
      "#f8f0f3",
      "#eddee4",
      "#d8bdc9",
      "#c49baa",
      "#ae8194",
      "#987383",
      "#865e71",
      "#714e60",
      "#604252",
      "#493541",
    ],
  },
  fontFamily: '"Hanken Grotesk", sans-serif',
  headings: { fontFamily: '"Cormorant Garamond", "Noto Serif", serif' },
  respectReducedMotion: true,
});

createRoot(document.getElementById("root")).render(
  <MantineProvider theme={theme} forceColorScheme="dark">
    <App />
  </MantineProvider>,
);
