import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Message } from "../types/Message";
import MessageList from "../components/MessageList";
import { getAllMessages } from "../services/MessageService";

function LandingPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllMessages();
      setMessages(data);
    } catch (err) {
      setError("Failed to load messages");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleNewMessage = () => {
    navigate("/create");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6  py-12 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-700">Messages</h1>
          <button
            onClick={handleNewMessage}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition"
          >
            Create
          </button>
        </div>

        {loading && (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 mt-4">Loading messages...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p>{error}</p>
          </div>
        )}

        {/* Message List */}
        {!loading && !error && <MessageList messages={messages} />}

        {!loading && !error && messages.length > 0 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button className="text-gray-400 font-medium">
              &lt;&lt; Previous
            </button>
            <button className="bg-white border border-gray-300 px-4 py-2 rounded font-medium">
              1
            </button>
            <button className="text-blue-600 font-medium hover:text-blue-700">
              Next &gt;&gt;
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default LandingPage;
