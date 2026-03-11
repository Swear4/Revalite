import React from 'react';
import { Link } from 'react-router-dom';

const VideoCard = ({ video }) => {
  // Utilise _id pour les objets MongoDB et id pour les objets locaux
  const videoId = video._id || video.id;
  
  return (
    <Link 
      to={`/video/${videoId}`} 
      className="group block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
    >
      {/* Thumbnail avec overlay premium */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://via.placeholder.com/480x360/e5e7eb/6b7280?text=${encodeURIComponent(video.title.substring(0, 20))}`;
          }}
        />
        
        {/* Badge Premium */}
        {video.premium && (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
            ⭐ PREMIUM
          </div>
        )}
        
        {/* Overlay de catégorie */}
        <div className="absolute top-2 left-2">
          {video.category === 'nutrition' && (
            <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              🥗 Nutrition
            </span>
          )}
          {video.category === 'manifestation' && (
            <span className="bg-purple-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              ✨ Manifestation
            </span>
          )}
          {video.category === 'general' && (
            <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              🎯 Général
            </span>
          )}
        </div>
        
        {/* Overlay hover avec bouton play */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <div className="transform scale-0 group-hover:scale-100 transition-transform duration-300">
            <div className="bg-white bg-opacity-90 rounded-full p-3 shadow-lg">
              <svg className="w-8 h-8 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contenu de la carte */}
      <div className="p-4">
        {/* Titre */}
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          {video.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {video.description ? video.description.substring(0, 120) : 'Aucune description disponible'}...
        </p>
        
        {/* Méta-informations */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          {/* Vues */}
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>{video.views || 0} vues</span>
          </div>
          
          {/* Type d'accès */}
          <div className="flex items-center">
            {video.type === 'free' ? (
              <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                Gratuit
              </span>
            ) : video.type === 'premium_monthly' ? (
              <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-1 rounded-full">
                Premium
              </span>
            ) : (
              <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
                Formation
              </span>
            )}
          </div>
        </div>
        
        {/* Tags */}
        {video.tags && video.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {video.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index} 
                className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
            {video.tags.length > 3 && (
              <span className="text-gray-400 text-xs">
                +{video.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

export default VideoCard;