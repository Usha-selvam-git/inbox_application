import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-blue-600 shadow-md sticky top-0 z-50">
  <div className="mx-auto w-full max-w-4xl px-6 py-4 flex items-center justify-between">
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