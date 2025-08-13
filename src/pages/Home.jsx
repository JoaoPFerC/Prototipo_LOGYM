import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiStar, FiMapPin } from 'react-icons/fi';
import { academies } from '../data/mockData';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${searchTerm}`);
  };

  const topAcademies = academies.sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <div className="bg-gray-900 text-white py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-6 text-white">LOGYM - ENCONTRE SUA ACADEMIA</h1>
          <p className="text-lg mb-12 text-gray-400">Descubra academias próximas a você com as melhores avaliações</p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="Buscar por nome, localização ou modalidade..."
                className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-400 text-lg focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="bg-blue-600 px-8 py-4 hover:bg-blue-700 transition-colors text-white uppercase">
                <FiSearch size={24} />
              </button>
            </div>
          </form>
          
          <Link to="/search" className="inline-block bg-blue-600 text-white uppercase px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            EXPLORAR ACADEMIAS
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">ACADEMIAS EM DESTAQUE</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {topAcademies.map(academy => (
            <div key={academy.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-700">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">{academy.name}</h3>
                <div className="flex items-center text-gray-400 mb-2">
                  <FiMapPin className="mr-2" />
                  <span>{academy.address}</span>
                </div>
                <div className="flex items-center mb-4">
                  <FiStar className="text-yellow-500 mr-1" />
                  <span className="font-semibold text-white">{academy.rating}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {academy.services.slice(0, 3).map(service => (
                    <span key={service} className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">
                      {service}
                    </span>
                  ))}
                </div>
                <Link 
                  to={`/academy/${academy.id}`}
                  className="block w-full text-center bg-blue-600 text-white uppercase py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  VER DETALHES
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;