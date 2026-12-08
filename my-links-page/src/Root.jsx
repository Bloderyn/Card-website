// The whole site, shared by the browser (main.jsx) and by the build, which
// writes the home page's HTML in advance (prerender.jsx).
import { createTheme, MantineProvider } from "@mantine/core";
import App from "./App.jsx";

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

export default function Root() {
  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      <App />
    </MantineProvider>
  );
}
