import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiStar, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { academies, reviews } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const AcademyDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [academyReviews, setAcademyReviews] = useState(reviews);
  
  const academy = academies.find(a => a.id === parseInt(id));
  
  if (!academy) {
    return <div className="container mx-auto px-4 py-8">Academia não encontrada</div>;
  }

  const academyReviewsList = academyReviews.filter(r => r.academyId === academy.id);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!user) {
      alert('Faça login para avaliar');
      return;
    }
    
    const review = {
      id: Date.now(),
      academyId: academy.id,
      userName: user.name,
      rating: newReview.rating,
      comment: newReview.comment
    };
    
    setAcademyReviews([...academyReviews, review]);
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg shadow-md p-8 mb-8 border border-gray-700">
          <h1 className="text-3xl font-bold mb-6 text-white">{academy.name}</h1>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="space-y-4">
                <div className="flex items-center">
                  <FiMapPin className="mr-3 text-gray-400" />
                  <span className="text-gray-200">{academy.address}</span>
                </div>
                
                <div className="flex items-center">
                  <FiPhone className="mr-3 text-gray-400" />
                  <span className="text-gray-200">{academy.phone}</span>
                </div>
                
                <div className="flex items-center">
                  <FiMail className="mr-3 text-gray-400" />
                  <span className="text-gray-200">{academy.email}</span>
                </div>
                
                <div className="flex items-center">
                  <FiStar className="mr-3 text-yellow-500" />
                  <span className="font-semibold text-lg text-white">{academy.rating}</span>
                  <span className="text-gray-400 ml-2">({academyReviewsList.length} avaliações)</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white">Serviços Oferecidos</h3>
              <div className="flex flex-wrap gap-2">
                {academy.services.map(service => (
                  <span key={service} className="bg-blue-900 text-blue-200 px-4 py-2 rounded-full">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-md p-8 border border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-white">Avaliações e Comentários</h2>
          
          {user && (
            <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-gray-700 rounded-lg border border-gray-600">
              <h3 className="text-lg font-semibold mb-4 text-white">Deixe sua avaliação</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-gray-200">Nota:</label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                >
                  {[1,2,3,4,5].map(num => (
                    <option key={num} value={num}>{num} estrela{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-gray-200">Comentário:</label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                  rows="4"
                  placeholder="Conte sua experiência..."
                  required
                />
              </div>
              
              <button type="submit" className="bg-blue-600 text-white uppercase px-6 py-2 rounded hover:bg-blue-700">
                ENVIAR AVALIAÇÃO
              </button>
            </form>
          )}
          
          <div className="space-y-6">
            {academyReviewsList.length === 0 ? (
              <p className="text-gray-400">Nenhuma avaliação ainda. Seja o primeiro a avaliar!</p>
            ) : (
              academyReviewsList.map(review => (
                <div key={review.id} className="border-b border-gray-600 pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">{review.userName}</span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}
                          size={16}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-300">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademyDetails;