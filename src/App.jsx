import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx"; // Move your current App logic into Home.jsx
import MovieDetails from "./pages/MovieDetails.jsx";
import CopilotAgent from "./components/CopilotAgent.jsx";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>

      <CopilotAgent />
    </>
  );
};

export default App;
