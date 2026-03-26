import Navbar from "./components/NavBar/NavBar";
import Home from "./pages/Home";
import useTheme from "./hooks/usetheme";

function App() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Home />
    </>
  );
}

export default App;