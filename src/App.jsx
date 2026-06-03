import Layout from "./components/Layout.jsx";
import { useTheme } from "./hooks/useTheme.js";

export default function App({ children }) {
  const theme = useTheme();

  return (
    <Layout theme={theme.theme} onToggleTheme={theme.toggleTheme}>
      {children}
    </Layout>
  );
}
