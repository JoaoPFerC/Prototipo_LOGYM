import React, { useState } from 'react';
import { FiPlus, FiTrash2, FiEye, FiSettings } from 'react-icons/fi';
import { academies, reviews, services } from '../data/mockData';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [academyList, setAcademyList] = useState(academies);
  const [serviceList, setServiceList] = useState(services);
  const [newAcademy, setNewAcademy] = useState({
    name: '', address: '', phone: '', email: '', services: []
  });

  const handleAddAcademy = (e) => {
    e.preventDefault();
    const academy = {
      id: Date.now(),
      ...newAcademy,
      rating: 0,
      services: newAcademy.services.filter(s => s)
    };
    setAcademyList([...academyList, academy]);
    setNewAcademy({ name: '', address: '', phone: '', email: '', services: [] });
  };

  const handleRemoveAcademy = (id) => {
    setAcademyList(academyList.filter(a => a.id !== id));
  };

  const handleRemoveService = (service) => {
    setServiceList(serviceList.filter(s => s !== service));
  };

  const renderDashboard = () => (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-blue-100 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-blue-800">Total de Academias</h3>
        <p className="text-3xl font-bold text-blue-600">{academyList.length}</p>
      </div>
      <div className="bg-green-100 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-green-800">Total de Avaliações</h3>
        <p className="text-3xl font-bold text-green-600">{reviews.length}</p>
      </div>
      <div className="bg-purple-100 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-purple-800">Serviços Disponíveis</h3>
        <p className="text-3xl font-bold text-purple-600">{serviceList.length}</p>
      </div>
    </div>
  );

  const renderAcademyManagement = () => (
    <div className="space-y-8">
      <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 text-white">Cadastrar Nova Academia</h3>
        <form onSubmit={handleAddAcademy} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nome da academia"
              className="px-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
              value={newAcademy.name}
              onChange={(e) => setNewAcademy({...newAcademy, name: e.target.value})}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
              value={newAcademy.email}
              onChange={(e) => setNewAcademy({...newAcademy, email: e.target.value})}
              required
            />
          </div>
          <input
            type="text"
            placeholder="Endereço completo"
            className="w-full px-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
            value={newAcademy.address}
            onChange={(e) => setNewAcademy({...newAcademy, address: e.target.value})}
            required
          />
          <input
            type="tel"
            placeholder="Telefone"
            className="w-full px-4 py-2 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
            value={newAcademy.phone}
            onChange={(e) => setNewAcademy({...newAcademy, phone: e.target.value})}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">Serviços (selecione múltiplos)</label>
            <div className="grid grid-cols-3 gap-2">
              {serviceList.map(service => (
                <label key={service} className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={newAcademy.services.includes(service)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setNewAcademy({...newAcademy, services: [...newAcademy.services, service]});
                      } else {
                        setNewAcademy({...newAcademy, services: newAcademy.services.filter(s => s !== service)});
                      }
                    }}
                  />
                  <span className="text-sm text-gray-200">{service}</span>
                </label>
              ))}
            </div>
          </div>
          <button type="submit" className="bg-blue-600 text-white uppercase px-6 py-2 rounded hover:bg-blue-700">
            <FiPlus className="inline mr-2" />
            CADASTRAR ACADEMIA
          </button>
        </form>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 text-white">Academias Cadastradas</h3>
        <div className="space-y-4">
          {academyList.map(academy => (
            <div key={academy.id} className="flex justify-between items-center p-4 border border-gray-600 rounded-lg">
              <div>
                <h4 className="font-semibold text-white">{academy.name}</h4>
                <p className="text-gray-400">{academy.address}</p>
                <p className="text-sm text-gray-500">{academy.phone}</p>
              </div>
              <button
                onClick={() => handleRemoveAcademy(academy.id)}
                className="text-red-600 hover:text-red-800"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFeedbackAnalysis = () => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
      <h3 className="text-xl font-semibold mb-4 text-white">Análise de Feedbacks</h3>
      <div className="space-y-4">
        {reviews.map(review => {
          const academy = academyList.find(a => a.id === review.academyId);
          return (
            <div key={review.id} className="p-4 border border-gray-600 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-white">{academy?.name}</h4>
                  <p className="text-sm text-gray-400">Por: {review.userName}</p>
                </div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}>★</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-300">{review.comment}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderServiceManagement = () => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
      <h3 className="text-xl font-semibold mb-4 text-white">Gerenciar Serviços</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {serviceList.map(service => (
          <div key={service} className="flex justify-between items-center p-3 border border-gray-600 rounded-lg">
            <span className="text-gray-200">{service}</span>
            <button
              onClick={() => handleRemoveService(service)}
              className="text-red-600 hover:text-red-800"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-white">PAINEL ADMINISTRATIVO</h1>
        
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200 border border-gray-700'
            }`}
          >
            <FiEye />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('academies')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'academies' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200 border border-gray-700'
            }`}
          >
            <FiPlus />
            Gerenciar Academias
          </button>
          <button
            onClick={() => setActiveTab('feedbacks')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'feedbacks' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200 border border-gray-700'
            }`}
          >
            <FiEye />
            Análise de Feedbacks
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeTab === 'services' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200 border border-gray-700'
            }`}
          >
            <FiSettings />
            Gerenciar Serviços
          </button>
        </div>

        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'academies' && renderAcademyManagement()}
        {activeTab === 'feedbacks' && renderFeedbackAnalysis()}
        {activeTab === 'services' && renderServiceManagement()}
      </div>
    </div>
  );
};

export default Admin;