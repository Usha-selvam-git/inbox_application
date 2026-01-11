import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import MessageDetailPage from "./pages/MessageDetailPage";
import CreateMessagePage from "./pages/CreateMessagePage";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/message/:id" element={<MessageDetailPage />} />
          <Route path="/create" element={<CreateMessagePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
