import { Routes, Route } from "react-router-dom";
import FrontPage from "./pages/FrontPage";
import ImageTaggingPage from "./pages/ImageTaggingPage"
import DiscussProjectPage from "./pages/DiscussProjectPage"


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FrontPage />} />
      <Route path="/DiscussProject" element={< DiscussProjectPage/>} />
      <Route path="/ImageProject" element={< ImageTaggingPage/>} />
    </Routes>
  );
}
