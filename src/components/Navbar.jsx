import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-8 py-4">
        <h1 className="text-2xl font-bold tracking-wide">
          React Assignment
        </h1>

        <div className="flex gap-8 text-lg">
          <Link
            to="/"
            className="hover:text-yellow-300 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/translator"
            className="hover:text-yellow-300 transition duration-300"
          >
            Translator
          </Link>

          <Link
            to="/random"
            className="hover:text-yellow-300 transition duration-300"
          >
            Random Generator
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;