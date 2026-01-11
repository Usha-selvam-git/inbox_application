import { useNavigate } from "react-router-dom";
import type { Message } from "../types/Message";
import { formatDate } from "../utils/dateFormatter";

interface MessageItemProps {
  message: Message;
}

function MessageItem({ message }: MessageItemProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/message/${message.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white border-b border-gray-200 px-8 py-5 hover:bg-gray-50 cursor-pointer transition flex items-center justify-between"
    >
      <div className="text-gray-500 font-normal text-base w-32">
        {formatDate(message.date)}
      </div>

      <div className="flex-1 text-gray-800 font-semibold text-lg">
        {message.subject}
      </div>
    </div>
  );
}

export default MessageItem;
