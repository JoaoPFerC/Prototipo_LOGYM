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
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Logym</Link>
        
        <div className="flex items-center space-x-4">
          <Link to="/" className="hover:text-blue-200">Início</Link>
          <Link to="/search" className="hover:text-blue-200">Buscar</Link>
          
          {user ? (
            <div className="flex items-center space-x-4">
              {isAdmin && (
                <Link to="/admin" className="hover:text-blue-200">Admin</Link>
              )}
              <div className="flex items-center space-x-2">
                <FiUser />
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-blue-200">
                <FiLogOut />
                <span>Sair</span>
              </button>
            </div>
          ) : (
            <Link to="/auth" className="hover:text-blue-200">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;