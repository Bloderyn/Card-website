import { createTheme, MantineProvider } from "@mantine/core";
import { createRoot } from "react-dom/client";
// Only the styles of the Mantine components in use, including the ones they
// are built on. Using a new component means adding its stylesheet here, in the
// same order as in @mantine/core/styles.css.
import "@mantine/core/styles/baseline.css";
import "@mantine/core/styles/default-css-variables.css";
import "@mantine/core/styles/global.css";
import "@mantine/core/styles/ScrollArea.css";
import "@mantine/core/styles/UnstyledButton.css";
import "@mantine/core/styles/VisuallyHidden.css";
import "@mantine/core/styles/Paper.css";
import "@mantine/core/styles/Overlay.css";
import "@mantine/core/styles/Loader.css";
import "@mantine/core/styles/CloseButton.css";
import "@mantine/core/styles/ModalBase.css";
import "@mantine/core/styles/FloatingIndicator.css";
import "@mantine/core/styles/Text.css";
import "@mantine/core/styles/Anchor.css";
import "@mantine/core/styles/Button.css";
import "@mantine/core/styles/Modal.css";
import "@mantine/core/styles/Tooltip.css";
import "@mantine/core/styles/Tabs.css";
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
