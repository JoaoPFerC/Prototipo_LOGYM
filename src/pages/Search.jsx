import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiSearch, FiStar, FiMapPin, FiPhone, FiMap } from 'react-icons/fi';
import { academies, services } from '../data/mockData';

const Search = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedService, setSelectedService] = useState('');
  const [filteredAcademies, setFilteredAcademies] = useState(academies);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    let filtered = academies;

    if (searchTerm) {
      filtered = filtered.filter(academy =>
        academy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        academy.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        academy.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedService) {
      filtered = filtered.filter(academy =>
        academy.services.includes(selectedService)
      );
    }

    setFilteredAcademies(filtered);
  }, [searchTerm, selectedService]);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-8 border border-gray-700">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar academias..."
                  className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <select
              className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="">Todas as modalidades</option>
              {services.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
            
            <button
              onClick={() => setShowMap(!showMap)}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                showMap ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'
              }`}
            >
              <FiMap />
              Mapa
            </button>
          </div>
        </div>

        {showMap && (
          <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-8 border border-gray-700">
            <div className="h-64 bg-gray-700 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-400">
                <FiMap size={48} className="mx-auto mb-4" />
                <p>Mapa Interativo (Simulação)</p>
                <p className="text-sm">Aqui seria exibido um mapa com as academias encontradas</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6">
          {filteredAcademies.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">Nenhuma academia encontrada</p>
            </div>
          ) : (
            filteredAcademies.map(academy => (
              <div key={academy.id} className="bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-700">
                <div className="flex flex-col md:flex-row justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-white">{academy.name}</h3>
                    
                    <div className="flex items-center text-gray-400 mb-2">
                      <FiMapPin className="mr-2" />
                      <span>{academy.address}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-400 mb-4">
                      <FiPhone className="mr-2" />
                      <span>{academy.phone}</span>
                    </div>
                    
                    <div className="flex items-center mb-4">
                      <FiStar className="text-yellow-500 mr-1" />
                      <span className="font-semibold mr-2 text-white">{academy.rating}</span>
                      <span className="text-gray-400">({Math.floor(Math.random() * 50) + 10} avaliações)</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {academy.services.map(service => (
                        <span key={service} className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <Link
                      to={`/academy/${academy.id}`}
                      className="block w-full md:w-auto text-center bg-blue-600 text-white uppercase px-6 py-2 rounded hover:bg-blue-700 transition-colors"
                    >
                      VER DETALHES
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;