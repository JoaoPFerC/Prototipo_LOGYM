import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-900 text-white p-4 font-sans">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">LOGYM</Link>
        
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-white uppercase hover:text-gray-300 transition-colors">INÍCIO</Link>
          <Link to="/search" className="text-white uppercase hover:text-gray-300 transition-colors">BUSCAR</Link>
          
          {user ? (
            <div className="flex items-center space-x-4">
              {isAdmin && (
                <Link to="/admin" className="text-white uppercase hover:text-gray-300 transition-colors">ADMIN</Link>
              )}
              <div className="flex items-center space-x-2">
                <FiUser />
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="flex items-center space-x-1 text-white uppercase hover:text-gray-300 transition-colors">
                <FiLogOut />
                <span>SAIR</span>
              </button>
            </div>
          ) : (
            <Link to="/auth" className="text-white uppercase hover:text-gray-300 transition-colors">LOGIN</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;