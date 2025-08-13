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
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Encontre a Academia Perfeita</h1>
          <p className="text-xl mb-8">Descubra academias próximas a você com as melhores avaliações</p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex bg-white rounded-lg overflow-hidden shadow-lg">
              <input
                type="text"
                placeholder="Buscar por nome, localização ou modalidade..."
                className="flex-1 px-6 py-4 text-gray-800 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="bg-orange-500 px-8 py-4 hover:bg-orange-600 transition-colors">
                <FiSearch size={24} />
              </button>
            </div>
          </form>
          
          <Link to="/search" className="inline-block mt-6 bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors">
            Explorar Academias
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Academias em Destaque</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {topAcademies.map(academy => (
            <div key={academy.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{academy.name}</h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <FiMapPin className="mr-2" />
                  <span>{academy.address}</span>
                </div>
                <div className="flex items-center mb-4">
                  <FiStar className="text-yellow-500 mr-1" />
                  <span className="font-semibold">{academy.rating}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {academy.services.slice(0, 3).map(service => (
                    <span key={service} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      {service}
                    </span>
                  ))}
                </div>
                <Link 
                  to={`/academy/${academy.id}`}
                  className="block w-full text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Ver Detalhes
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