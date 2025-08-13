import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiLock, FiMail } from 'react-icons/fi';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (login(formData.email, formData.password, isAdminLogin)) {
      navigate(isAdminLogin ? '/admin' : '/');
    } else {
      alert('Credenciais inválidas');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white">
            {isAdminLogin ? 'ÁREA ADMINISTRATIVA' : isLogin ? 'ENTRAR' : 'CRIAR CONTA'}
          </h2>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-md p-8 border border-gray-700">
          {!isAdminLogin && (
            <div className="flex mb-6">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 px-4 rounded-l-lg ${
                  isLogin ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 px-4 rounded-r-lg ${
                  !isLogin ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'
                }`}
              >
                Cadastrar
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && !isAdminLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Nome</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Email</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                  placeholder={isAdminLogin ? "admin@logym.com" : "seu@email.com"}
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">Senha</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  required
                  className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                  placeholder={isAdminLogin ? "admin123" : "Sua senha"}
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isAdminLogin ? 'ENTRAR COMO ADMIN' : isLogin ? 'ENTRAR' : 'CRIAR CONTA'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsAdminLogin(!isAdminLogin)}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              {isAdminLogin ? 'VOLTAR PARA ÁREA DO CLIENTE' : 'ACESSO ADMINISTRATIVO'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;