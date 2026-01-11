import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import MessageDetailPage from "./pages/MessageDetailPage";
import CreateMessagePage from "./pages/CreateMessagePage";

function App() {
  return (
    <BrowserRouter>
      <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 min-h-0">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/message/:id" element={<MessageDetailPage />} />
            <Route path="/create" element={<CreateMessagePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;