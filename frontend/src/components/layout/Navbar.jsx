import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { API_BASE_URL } from '../../utils/api';
import { LuBookOpen } from 'react-icons/lu';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const imageUrl = `${API_BASE_URL}/${user?.profilePictureUrl}`;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#1a0a0a]/80 border-b border-white/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        <Link 
          to={user?.role === 'ADMIN' ? '/admin' : user?.role === 'USER' ? '/collection' : '/'} 
          className="flex items-center gap-2 group"
        >

          <span className="font-display text-xl tracking-tight text-white font-bold">
            Biblio<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#800020]">Nova</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400 font-medium">
          {/* GUEST Navigation */}
          {!user && (
            <>
              <NavLink to="/" end className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>Home</NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>About</NavLink>
            </>
          )}

          {/* USER Navigation */}
          {user?.role === 'USER' && (
            <>
              <NavLink to="/collection" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>Collection</NavLink>
              <NavLink to="/favorites" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>Favorites</NavLink>
              <NavLink to="/history" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>History</NavLink>
            </>
          )}

          {/* ADMIN Navigation */}
          {user?.role === 'ADMIN' && (
            <>
              <NavLink to="/admin" end className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>Dashboard</NavLink>
              <NavLink to="/admin/users" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>Users</NavLink>
              <NavLink to="/admin/books" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>Books</NavLink>
              <NavLink to="/admin/ai-settings" className={({ isActive }) => isActive ? "text-white transition-colors" : "hover:text-white transition-colors"}>AI Settings</NavLink>
            </>
          )}
        </div>

        <div className="flex items-center">
          {user ? (
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 focus:outline-none group"
              >
                <div className="w-9 h-9 rounded-full bg-[#800020] flex items-center justify-center text-white font-bold overflow-hidden border border-white/10 group-hover:border-[#ff4d4d]/50 transition-all">
                  <img src={imageUrl} alt={user.username} className="w-full h-full object-cover"
                    onError={e => { e.target.onerror = null; e.target.style.display = 'none'; }}
                  />
                </div>
                <span className="text-sm font-medium text-white hidden sm:block">
                  {user.username}
                </span>
              </button>

              <button onClick={handleLogout} className="Btn ml-2">
                <div className="sign">
                  <svg viewBox="0 0 512 512">
                    <path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path>
                  </svg>
                </div>
                <div className="text font-sans">Logout</div>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#b3002d] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_15px_rgba(128,0,32,0.3)] hover:shadow-[0_0_20px_rgba(128,0,32,0.5)] hover:brightness-110 transition-all"
            >
              Login / Get Started
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
