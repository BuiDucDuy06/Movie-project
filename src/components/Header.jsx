import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { MovieContext } from '../context/MovieProvider';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faUser } from '@fortawesome/free-solid-svg-icons';

function Header({ onSearch, onHomeClick }) {
  const [textSearch, setSearch] = useState('');
  const { user, logout,scrollToTop } = useContext(MovieContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu visibility

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="py-3 px-4 flex items-center justify-between bg-black/80 fixed top-0 left-0 w-full z-[9990]">
      {/* Logo */}
      <h1 className="text-[30px] uppercase font-bold text-red-700">
        <Link to="/" onClick={onHomeClick}>
          Movie Trailer
        </Link>
      </h1>

      {/* Hamburger Menu for Mobile */}
      <div className="lg:hidden">
        <button
          onClick={toggleMenu}
          className="text-white text-2xl focus:outline-none"
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>
      </div>

      {/* Navigation Links and Search */}
      <nav
        className={`${
          menuOpen ? 'block' : 'hidden'
        } lg:flex items-center space-x-4 absolute lg:relative top-14 lg:top-auto left-0 lg:left-auto bg-black/90 lg:bg-transparent w-full lg:w-auto p-4 lg:p-0`}
      >
        <Link
          to="/"
          className="text-white hover:text-red-700 text-lg font-semibold uppercase block lg:inline"
          onClick={onHomeClick}
        >
          Home
        </Link>
        <Link
          to="/about"
          className="text-white hover:text-red-700 text-lg font-semibold uppercase block lg:inline"
          onClick={scrollToTop}
        >
          About
        </Link>
        <Link
          to="/contact"
          className="text-white hover:text-red-700 text-lg font-semibold uppercase block lg:inline"
          onClick={scrollToTop}
        >
          Contact
        </Link>
        <Link
          to="/moviesall"
          className="text-white hover:text-red-700 text-lg font-semibold uppercase block lg:inline"
          onClick={scrollToTop}
        >
          List
        </Link>

        {/* Search Input (Visible in Menu on Mobile) */}
        <div className="flex mt-4 lg:mt-0 lg:flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search"
            className="w-full lg:min-w-[300px] py-2 px-4 rounded-lg outline-none"
            onChange={(e) => setSearch(e.target.value)}
            value={textSearch}
          />
          <button
            className="py-2 px-4 text-white bg-red-700 rounded-lg font-bold"
            onClick={() => {
              onSearch(textSearch);
              setMenuOpen(false); // Close menu after search on mobile
            }}
          >
            Search
          </button>
        </div>
      </nav>

      {/* User Section */}
      <div className="relative group">
        {user ? (
          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="flex items-center py-3 px-4 text-white bg-red-700 rounded-full text-xl"
            >
              <FontAwesomeIcon icon={faUser} />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-[160px] bg-white text-black rounded-lg shadow-xl border-solid border-[1px] border-gray-400">
                <Link to="/profile" className="block px-4 py-2 m-2 border-solid border-2 border-red-700 rounded-lg hover:bg-gray-200">
                  Profile: {user.username}
                </Link>
                <button
                  onClick={logout}
                  className="block w-[145px] px-4 py-2 m-2 rounded-lg text-left text-white bg-red-700 hover:bg-red-800"
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex space-x-2">
            <Link to="/login" className="py-2 px-4 bg-red-700 text-white rounded-lg">
              Sign in
            </Link>
            <Link
              to="/register"
              className="py-2 px-4 bg-gray-200 text-red-700 rounded-lg border-2 border-red-700"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Header;
