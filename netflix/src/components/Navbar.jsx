import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isSearchExpanded, setIsSearchExpanded] = useState(initialQuery.length > 0);

  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  // Sync state with URL changes (e.g., when navigating between search and home)
  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    } else if (query === '') {
      navigate('/');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const toggleSearch = () => {
    setIsSearchExpanded(true);
    setTimeout(() => searchInputRef.current?.focus(), 100);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-black' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center justify-between px-4 lg:px-12 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-4 lg:gap-10">
          <Link to="/" className="text-red-600 text-2xl lg:text-3xl font-bold tracking-tighter">NETFLIX</Link>

          <ul className="hidden lg:flex items-center gap-5 text-sm font-medium text-zinc-300">
            <li className="text-white hover:text-zinc-400 cursor-pointer transition-colors">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-zinc-400 cursor-pointer transition-colors">
              <Link to="/category/tv-shows">TV Shows</Link>
            </li>
            <li className="hover:text-zinc-400 cursor-pointer transition-colors">
              <Link to="/category/movies">Movies</Link>
            </li>
            <li className="hover:text-zinc-400 cursor-pointer transition-colors">
              <Link to="/category/video-games">Video Games</Link>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5 text-white">
          <form
            onSubmit={handleSearchSubmit}
            className={`flex items-center gap-2 border transition-all duration-300 p-1 px-2 ${isSearchExpanded ? 'border-white bg-black/50 w-40 lg:w-64' : 'border-transparent w-8'}`}
          >
            <Search
              className="w-5 h-5 cursor-pointer flex-shrink-0"
              onClick={toggleSearch}
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Titles, people, genres"
              className={`bg-transparent border-none outline-none text-sm transition-all duration-300 ${isSearchExpanded ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
              value={searchQuery}
              onChange={handleSearchChange}
              onBlur={() => !searchQuery && setIsSearchExpanded(false)}
            />
          </form>

          <p className="hidden md:block text-sm cursor-pointer hover:text-zinc-400">Children</p>
          <Bell className="w-5 h-5 cursor-pointer hidden md:block" />

          <div
            onClick={logout}
            className="group relative flex items-center gap-2 cursor-pointer"
            title="Click to Logout"
          >
            <div className="w-8 h-8 bg-zinc-700 rounded overflow-hidden border border-zinc-600">
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Profile" />
            </div>
            <p className="text-xs text-zinc-400 group-hover:text-white transition-colors hidden lg:block">
              Hi, {user?.name || 'User'}
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
