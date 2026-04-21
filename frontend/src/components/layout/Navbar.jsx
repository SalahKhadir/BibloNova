import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/BibloNova_LogoNOBG.png';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#000000]/70 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link 
              to={user?.role === 'ADMIN' ? '/admin' : user?.role === 'USER' ? '/collection' : '/'} 
              className="flex items-center text-xl font-bold tracking-tight text-white hover:text-brand-stone transition-colors"
            >
              <img src={logo} alt="BibloNova Logo" className="h-8 w-auto mr-2 object-contain" />
              BibloNova
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {/* GUEST Navigation */}
            {!user && (
              <>
                <Link to="/" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  Home
                </Link>
                <Link to="/about" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  About
                </Link>
              </>
            )}

            {/* USER Navigation */}
            {user?.role === 'USER' && (
              <>
                <Link to="/collection" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  Book Collection
                </Link>
                <Link to="/history" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  Read History
                </Link>
                <Link to="/profile" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  Profile
                </Link>
              </>
            )}

            {/* ADMIN Navigation */}
            {user?.role === 'ADMIN' && (
              <>
                <Link to="/admin/users" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  User Management
                </Link>
                <Link to="/admin/books" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  Book Management
                </Link>
                <Link to="/admin/analytics" className="text-sm font-medium text-brand-stone/80 hover:text-white transition-colors duration-200">
                  Analytics
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-brand-deep-red flex items-center justify-center text-white font-bold overflow-hidden border border-brand-grey-orange/30">
                    {user.profilePictureUrl ? (
                      <img src={user.profilePictureUrl} alt={user.username} className="w-full h-full object-cover" />
                    ) : (
                      <span>{user.username?.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <span className="text-sm font-medium text-brand-stone hidden sm:block">
                    {user.username}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-brand-dark-red hover:bg-[#3d0b0b] text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-brand-grey-orange/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-brand-deep-red hover:bg-[#7a0a13] text-white px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 shadow-[0_0_15px_rgba(102,8,16,0.3)]"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
