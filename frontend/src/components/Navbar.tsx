import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="max-w-4xl bg-blue-600 shadow-md mt-6 rounded-xl mx-auto">
      <div className="px-6 py-4 flex items-center justify-between">
        <Link to="/">
          <h1 className="text-2xl hover:text-blue-100 text-white font-bold transition">
            Inbox Application
          </h1>
        </Link>
        <Link
          to="/"
          className="text-white hover:text-blue-100 font-medium text-lg transition"
        >
          Home
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
