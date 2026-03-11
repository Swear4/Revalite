import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API_URL from '../config/api';

const VideoDetail = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { isAuthenticated, isPremiumUser } = useContext(AuthContext);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/api/videos/${id}`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setVideo(data);
          
          // Récupérer des vidéos similaires
          const allVideosResponse = await fetch(`${API_URL}/api/videos`, {
            headers: {
              'Authorization': token ? `Bearer ${token}` : ''
            }
          });
          
          if (allVideosResponse.ok) {
            const allVideos = await allVideosResponse.json();
            const related = allVideos
              .filter(v => v._id !== data._id && v.tags.some(tag => data.tags.includes(tag)))
              .slice(0, 6);
            setRelatedVideos(related);
          }
        } else {
          const errorData = await response.json();
          setError(errorData.message || 'Impossible de charger la vidéo');
        }
      } catch (err) {
        console.error('Erreur lors du chargement de la vidéo:', err);
        setError('Une erreur est survenue lors du chargement de la vidéo');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchVideo();
  }, [id, isAuthenticated]);

  const getYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const getCategoryStyle = (category) => {
    switch(category) {
      case 'nutrition':
        return 'bg-gradient-to-r from-green-500 to-emerald-500';
      case 'manifestation':
        return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'general':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600';
    }
  };

  const getCategoryEmoji = (category) => {
    switch(category) {
      case 'nutrition': return '🥗';
      case 'manifestation': return '✨';
      case 'general': return '🎯';
      default: return '📹';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
            <p className="text-white text-lg font-medium">Chargement de la vidéo...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="bg-gradient-to-br from-red-50 to-pink-100 rounded-3xl shadow-xl p-8 md:p-12 border border-red-100 max-w-2xl mx-auto text-center">
            <div className="text-6xl mb-6">😕</div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">Vidéo non trouvée</h2>
            <p className="text-lg text-gray-600 mb-8">{error || "La vidéo que vous recherchez n'existe pas."}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/" 
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold py-3 px-8 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg"
              >
                🏠 Retour à l'accueil
              </Link>
              <Link 
                to="/nutrition" 
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-8 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg"
              >
                🥗 Vidéos Nutrition
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const youtubeId = getYouTubeId(video.url);
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}`;
  const canAccessVideo = !video.accessDenied && (!video.premium || isPremiumUser);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section avec breadcrumb */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-6">
            <nav className="flex items-center space-x-2 text-white">
              <Link to="/" className="hover:text-yellow-200 transition duration-300">
                🏠 Accueil
              </Link>
              <span>/</span>
              <Link 
                to={video.category === 'nutrition' ? '/nutrition' : '/manifestation'} 
                className="hover:text-yellow-200 transition duration-300"
              >
                {getCategoryEmoji(video.category)} {video.category === 'nutrition' ? 'Nutrition' : 'Manifestation'}
              </Link>
              <span>/</span>
              <span className="text-yellow-200 font-medium">
                {video.title.length > 30 ? `${video.title.substring(0, 30)}...` : video.title}
              </span>
            </nav>
          </div>

          {/* Header avec infos vidéo */}
          <div className={`${getCategoryStyle(video.category)} text-white rounded-3xl shadow-xl p-6 md:p-8`}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-4">
                  <span className="bg-white/20 text-white text-sm font-bold px-3 py-1 rounded-full mr-3">
                    {getCategoryEmoji(video.category)} {video.category === 'nutrition' ? 'Nutrition' : 'Manifestation'}
                  </span>
                  {video.premium && (
                    <span className="bg-yellow-400 text-yellow-900 text-sm font-bold px-3 py-1 rounded-full">
                      ⭐ PREMIUM
                    </span>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold mb-4">{video.title}</h1>
                <div className="flex flex-wrap items-center gap-6 text-white/90">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>{video.views || 0} vues</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Durée : {video.duration || 'Non spécifiée'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Player vidéo - Style harmonisé */}
        <section className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          {canAccessVideo ? (
            <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
              <iframe 
                src={embedUrl} 
                title={video.title}
                className="absolute top-0 left-0 w-full h-full rounded-t-3xl"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onError={(e) => {
                  console.error("Erreur de chargement de l'iframe:", e);
                }}
              ></iframe>
            </div>
          ) : (
            <div className="relative bg-gradient-to-br from-gray-900 to-black flex items-center justify-center" style={{ paddingBottom: '56.25%', height: 0 }}>
              <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                <div className="max-w-md">
                  <div className="text-6xl mb-6">🔒</div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Contenu Premium</h2>
                  <p className="text-gray-300 mb-8 text-lg">
                    Cette vidéo est disponible uniquement pour les membres premium.
                  </p>
                  <Link 
                    to="/premium" 
                    className="inline-block bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-2xl text-lg transition duration-300 transform hover:scale-105 shadow-lg"
                  >
                    ✨ Passer à Premium
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Informations détaillées */}
          <div className="p-6 md:p-8">
            {/* Tags */}
            {video.tags && video.tags.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">🏷️ Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {video.tags.map((tag, index) => (
                    <span 
                      key={index} 
                      className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {/* Description */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                📝 Description
              </h3>
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {video.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to action pour non-premium */}
        {!canAccessVideo && (
          <section className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl shadow-xl p-8 border-l-4 border-yellow-400 mb-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎁</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Vous voulez regarder cette vidéo ?</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Passez à notre forfait premium pour accéder à ce contenu et à tous les autres contenus exclusifs de {video.category === 'nutrition' ? 'nutrition' : 'manifestation'}.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/premium" 
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-2xl text-lg transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  ⭐ Obtenir l'accès Premium
                </Link>
                <Link 
                  to={video.category === 'nutrition' ? '/nutrition' : '/manifestation'}
                  className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  🔙 Voir d'autres vidéos
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Vidéos similaires - Style harmonisé */}
        {relatedVideos.length > 0 && (
          <section className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-3xl shadow-xl p-8 border border-purple-100">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">🎬</div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Vidéos similaires</h2>
              <p className="text-lg text-gray-600">D'autres contenus qui pourraient vous intéresser</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedVideos.map(relatedVideo => (
                <Link 
                  key={relatedVideo._id || relatedVideo.id} 
                  to={`/video/${relatedVideo._id || relatedVideo.id}`} 
                  className="group block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative">
                    <img 
                      src={relatedVideo.thumbnailUrl} 
                      alt={relatedVideo.title} 
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://via.placeholder.com/400x300/e5e7eb/6b7280?text=${encodeURIComponent(relatedVideo.title.substring(0, 20))}`;
                      }}
                    />
                    
                    {/* Badge premium */}
                    {relatedVideo.premium && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                        ⭐ PREMIUM
                      </div>
                    )}
                    
                    {/* Badge catégorie */}
                    <div className="absolute top-2 left-2">
                      <span className={`${getCategoryStyle(relatedVideo.category)} text-white text-xs font-semibold px-2 py-1 rounded-full`}>
                        {getCategoryEmoji(relatedVideo.category)} {relatedVideo.category === 'nutrition' ? 'Nutrition' : 'Manifestation'}
                      </span>
                    </div>

                    {/* Overlay hover */}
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
                  
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                      {relatedVideo.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedVideo.description?.substring(0, 100)}...
                    </p>
                    
                    {/* Méta informations */}
                    <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{relatedVideo.views || 0} vues</span>
                      </div>
                      
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        relatedVideo.type === 'free' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {relatedVideo.type === 'free' ? 'Gratuit' : 'Premium'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Bouton voir plus */}
            <div className="text-center mt-8">
              <Link 
                to={video.category === 'nutrition' ? '/nutrition' : '/manifestation'}
                className={`inline-block ${getCategoryStyle(video.category)} hover:shadow-lg text-white font-bold py-4 px-8 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg`}
              >
                {getCategoryEmoji(video.category)} Voir toutes les vidéos {video.category === 'nutrition' ? 'Nutrition' : 'Manifestation'}
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default VideoDetail;