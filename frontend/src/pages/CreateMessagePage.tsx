import { useState, type FormEvent, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { createMessage } from "../services/MessageService";

function CreateMessagePage() {
  const [subject, setSubject] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState({
    subject: "",
    text: "",
  });
  const navigate = useNavigate();

  const validateForm = (): boolean => {
    const newErrors = { subject: "", text: "" };
    let isValid = true;

    if (!subject.trim()) {
      newErrors.subject = "Subject is required";
      isValid = false;
    } else if (subject.trim().length > 40) {
      newErrors.subject = "Subject must be 40 characters or less";
      isValid = false;
    }

    if (!text.trim()) {
      newErrors.text = "Message text is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubjectChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 40) {
      setSubject(value);
      if (errors.subject) {
        setErrors({ ...errors, subject: "" });
      }
    }
  };

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (errors.text) {
      setErrors({ ...errors, text: "" });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await createMessage(subject.trim(), text.trim());
      navigate("/");
    } catch (err) {
      setError("Failed to create message. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const Cancel = () => {
    navigate("/");
  };

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
          Create New Message
        </h1>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p>{error}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-md p-5 sm:p-6"
        >
          <div className="mb-5">
            <label
              className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base"
              htmlFor="subject"
            >
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={handleSubjectChange}
              placeholder="Enter message subject (max 40 characters)"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.subject ? "border-red-500" : "border-gray-300"
              }`}
            />
            <div className="flex justify-between mt-1">
              {errors.subject && (
                <p className="text-red-500 text-sm">{errors.subject}</p>
              )}
              <p
                className={`text-sm ml-auto ${
                  subject.length >= 35
                    ? "text-red-500 font-semibold"
                    : "text-gray-500"
                }`}
              >
                {subject.length}/40
              </p>
            </div>
          </div>

          <div className="mb-5">
            <label
              className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base"
              htmlFor="text"
            >
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="text"
              value={text}
              onChange={handleTextChange}
              placeholder="Enter your message"
              rows={4}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none ${
                errors.text ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.text && (
              <p className="text-red-500 text-sm mt-1">{errors.text}</p>
            )}
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              {loading ? "Creating..." : "Submit"}
            </button>
            <button
              type="button"
              onClick={Cancel}
              disabled={loading}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition font-medium disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateMessagePage;
