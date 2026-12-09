import { Routes, Route } from "react-router";
import Homepage from "./pages/homepage";
import NoteDetailPage from "./pages/noteDetailPage";
import CreatePage from "./pages/createPage";
import RateLimitExceeded from "./components/RateLimitExceeded";

const App = () => {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
      <RateLimitExceeded />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/notes/:id" element={<NoteDetailPage />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
    </div>
  );
};

export default App;
