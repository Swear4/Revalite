import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout, isAuthenticated, isPremiumUser } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const toggleMobile = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 shadow-lg fixed w-full top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-white nav-logo hover:text-yellow-300 transition duration-300">
              Rêv'alité
            </Link>
          </div>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center space-x-5">
            <Link
              to="/"
              className={`px-2 py-2 rounded-lg font-medium transition duration-300 text-sm ${
                isActive('/') 
                  ? 'bg-white/20 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              🏠 Accueil
            </Link>
            
            <Link
              to="/nutrition"
              className={`px-2 py-2 rounded-lg font-medium transition duration-300 text-sm ${
                isActive('/nutrition') 
                  ? 'bg-white/20 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              🥗 Nutrition
            </Link>
            
            <Link
              to="/manifestation"
              className={`px-2 py-2 rounded-lg font-medium transition duration-300 text-sm ${
                isActive('/manifestation') 
                  ? 'bg-white/20 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              ✨ Manifestation
            </Link>
            
            <Link
              to="/formations"
              className={`px-2 py-2 rounded-lg font-medium transition duration-300 text-sm ${
                isActive('/formations') 
                  ? 'bg-white/20 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              🎓 Formations
            </Link>
            <Link
              to="/about"
              className={`px-2 py-2 rounded-lg font-medium transition duration-300 text-sm ${
                isActive('/about') 
                  ? 'bg-white/20 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              À Propos
            </Link>
            <Link
              to="/premium"
              className={`px-2 py-2 rounded-lg font-medium transition duration-300 text-sm ${
                isActive('/premium') 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' 
                  : 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white hover:from-yellow-400 hover:to-orange-500'
              }`}
            >
              {isPremiumUser ? '⭐ Premium Gold' : '⭐ Premium'}
            </Link>
            
            {/* Lien admin (administrateurs uniquement) */}
            {isAuthenticated && user && (user.role === 'admin' || user.role === 'super_admin') && (
              <Link
                to="/admin"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition duration-300 ${
                  isActive('/admin') 
                    ? 'bg-red-500 text-white shadow-lg' 
                    : 'text-red-300 hover:text-white hover:bg-red-600/20 border border-red-500/30'
                }`}
              >
                Admin
              </Link>
            )}           

            {/* Boutons utilisateur pour desktop - compacts */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-2 ml-3 pl-3 border-l border-gray-600">
                <span className="text-gray-300 text-xs whitespace-nowrap">
                  {user?.firstName || user?.username} !
                </span>
                {/* Lien paramètres */}
                <Link
                  to="/settings"
                  className={`px-2 py-1 rounded text-xs font-medium transition duration-300 ${
                    isActive('/settings') 
                      ? 'bg-blue-500 text-white shadow-lg' 
                      : 'text-gray-300 hover:text-white hover:bg-blue-600/20'
                  }`}
                  title="Paramètres"
                >
                  ⚙️
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs transition duration-300"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 ml-3 pl-3 border-l border-gray-600">
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-white px-2 py-1 transition duration-300 text-xs"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded transition duration-300 text-xs"
                >
                  Inscription
                </Link>
              </div>
            )}
          </div>

          {/* Menu hamburger pour mobile et tablette */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobile}
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white transition duration-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile/tablette avec scroll */}
        {isOpen && (
          <div className="lg:hidden bg-gray-800/95 backdrop-blur-sm rounded-lg mt-2 mb-4 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                  isActive('/') 
                    ? 'bg-white/20 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                🏠 Accueil
              </Link>
              
              <Link
                to="/nutrition"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                  isActive('/nutrition') 
                    ? 'bg-white/20 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                🥗 Nutrition
              </Link>
              
              <Link
                to="/manifestation"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                  isActive('/manifestation') 
                    ? 'bg-white/20 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                ✨ Manifestation
              </Link>
              
              <Link
                to="/formations"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                  isActive('/formations') 
                    ? 'bg-white/20 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                🎓 Formations
              </Link>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                  isActive('/about') 
                    ? 'bg-white/20 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                À Propos
              </Link>
              <Link
                to="/premium"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                  isActive('/premium') 
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' 
                    : 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white hover:from-yellow-400 hover:to-orange-500'
                }`}
              >
                {isPremiumUser ? '⭐ Premium Gold' : '⭐ Premium'}
              </Link>
              
              {/* Lien admin mobile (administrateurs uniquement) */}
              {isAuthenticated && user && (user.role === 'admin' || user.role === 'super_admin') && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                    isActive('/admin') 
                      ? 'bg-red-500 text-white' 
                      : 'text-red-300 hover:text-white hover:bg-red-600/20 border border-red-500/30'
                  }`}
                >
                  🛠️ Administration
                </Link>
              )}             

              {/* Section utilisateur mobile/tablette */}
              <div className="border-t border-gray-700 pt-4 mt-4">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="px-4 py-2 text-gray-300 text-sm">
                      Salut {user?.firstName || user?.username} ! 👋
                    </div>
                    {/* Lien paramètres mobile */}
                    <Link
                      to="/settings"
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-lg font-medium transition duration-300 ${
                        isActive('/settings') 
                          ? 'bg-blue-500 text-white' 
                          : 'text-blue-300 hover:text-white hover:bg-blue-600/20 border border-blue-500/30'
                      }`}
                    >
                      ⚙️ Paramètres
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition duration-300"
                    >
                      🚪 Déconnexion
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition duration-300"
                    >
                      🔑 Connexion
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300 text-center"
                    >
                      ✨ Inscription
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;