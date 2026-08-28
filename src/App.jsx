import { ThemeProvider } from "./context/ThemeContext";
import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";
import Home from "./pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <ScrollProgress />
      <BackToTop />
      <Home />
    </ThemeProvider>
  );
}