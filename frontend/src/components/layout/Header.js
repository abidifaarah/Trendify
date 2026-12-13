import { useState } from "react";
import { FaSearch } from "react-icons/fa"; // Import the search icon

function Header() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search Term:", searchTerm);
  };

  return (
    <header className="fixed w-full top-0 left-0 bg-white shadow-md z-50">
      <nav className="max-w-screen-xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <img
          src="/assets/logo.jpg"
          alt="Logo"
          className="h-10"
        />

        {/* Spacer to push the search bar towards the right */}
        <div className="flex-grow"></div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-2 border-r border-gray-300 focus:outline-none w-48"
          />
          <button 
            type="submit" 
            className="bg-blue-500 text-white p-2 hover:bg-blue-600">
            <FaSearch />
          </button>
        </form>
      </nav>
    </header>
  );
}

export default Header;
