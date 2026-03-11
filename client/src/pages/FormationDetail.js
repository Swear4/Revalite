import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import FormationPurchase from '../components/FormationPurchase';
import API_URL from '../config/api';

const FormationDetail = () => {
  const { id } = useParams();
  const [formation, setFormation] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated, user} = useContext(AuthContext);

  useEffect(() => {
    const fetchFormationDetails = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        // Récupérer les détails de la formation
        const formationResponse = await fetch(`${API_URL}/api/formations/${id}`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (formationResponse.ok) {
          const formationData = await formationResponse.json();
          setFormation(formationData);
          
          // Récupérer les vidéos de la formation
          const videosResponse = await fetch(`${API_URL}/api/videos/formation/${id}`, {
            headers: {
              'Authorization': token ? `Bearer ${token}` : ''
            }
          });
          
          if (videosResponse.ok) {
            const videosData = await videosResponse.json();
            setVideos(videosData);
          }
          
          setError(null);
        } else {
          throw new Error('Formation non trouvée');
        }
      } catch (err) {
        console.error('Erreur lors du chargement de la formation:', err);
        setError('Impossible de charger la formation.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchFormationDetails();
  }, [id, isAuthenticated]);

  const isVideoUnlocked = (video, index) => {
    if (!formation?.isSequential) return true;
    if (index === 0) return true;
    
    // Logique de déblocage séquentiel
    const previousVideo = videos[index - 1];
    return previousVideo?.completed || false;
  };

  const canAccessFormation = () => {
    if (!formation) return false;
    
    // Formation gratuite : accès pour tous
    if (formation.price === 0) return true;
    
    // Formation payante : vérifier selon la catégorie
    if (user) {
      // Vérifier si l'utilisateur a acheté cette formation
      const hasPurchased = user.purchasedFormations?.some(
        pf => pf.formationId === formation._id
      );
      
      if (hasPurchased) return true;
      
      // Accès spécifique selon la catégorie
      if (formation.category === 'nutrition') {
        return user.premiumGold; // UNIQUEMENT Premium Gold pour nutrition
      }
      
      if (formation.category === 'manifestation') {
        return user.isPremium; // UNIQUEMENT Premium Argent pour manifestation
      }
    }
    
    return false;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 flex justify-center">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-center">Chargement de la formation...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !formation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">😕</div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Formation non trouvée</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link 
              to="/formations" 
              className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105"
            >
              ← Retour aux formations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-white rounded-lg shadow-lg overflow-hidden mb-8 ${
            formation.category === 'nutrition' 
              ? 'bg-gradient-to-r from-green-500 via-orange-500 to-pink-500'
              : formation.category === 'manifestation'
              ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600'
              : 'bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500'
          }`}>
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4">
                {formation.category === 'nutrition' ? '🥗' : 
                 formation.category === 'manifestation' ? '✨' : '🎯'}
              </div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                {formation.title}
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                {formation.description}
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-xl md:text-2xl font-bold">{formation.videoCount}</div>
                    <div className="text-sm opacity-90">Vidéos</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold">{formation.duration}</div>
                    <div className="text-sm opacity-90">Durée</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold">{formation.level}</div>
                    <div className="text-sm opacity-90">Niveau</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold">
                      {formation.price === 0 ? 'Gratuit' : `${formation.price}€`}
                    </div>
                    <div className="text-sm opacity-90">Prix</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        
        {/* Section Aperçu et Actions */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
          <div className="md:flex">
            {/* Image de la formation */}
            <div className="md:w-1/3 relative">
              <img 
                src={formation.thumbnailUrl} 
                alt={formation.title}
                className="w-full h-64 md:h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/400x300/e5e7eb/6b7280?text=Formation";
                }}
              />
              
              {/* Badges sur l'image */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg ${
                  formation.category === 'nutrition' 
                    ? 'bg-green-500' 
                    : formation.category === 'manifestation'
                    ? 'bg-purple-500'
                    : 'bg-blue-500'
                }`}>
                  {formation.category === 'nutrition' && '🥗 Nutrition'}
                  {formation.category === 'manifestation' && '✨ Manifestation'}
                  {formation.category === 'general' && '🎯 Général'}
                </span>
                
                {formation.price > 0 && (
                  <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    💰 Payante
                  </span>
                )}
              </div>
            </div>
            
            {/* Contenu */}
            <div className="md:w-2/3 p-6 md:p-8">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  À propos de cette formation
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {formation.description}
                </p>
              </div>

              {/* Boutons d'action */}
              <div className="flex flex-col sm:flex-row gap-4">
                {canAccessFormation() ? (
                  <Link 
                    to="#videos" 
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-2xl text-center transition duration-300 transform hover:scale-105 shadow-lg"
                  >
                    ✅ Accéder à la formation
                  </Link>
                ) : formation.price === 0 ? (
                  <Link 
                    to="/login" 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-2xl text-center transition duration-300 transform hover:scale-105 shadow-lg"
                  >
                    🔑 Se connecter pour accéder
                  </Link>
                ) : (
                  <>
                    <div className="flex-1">
                      <FormationPurchase formation={formation} user={user} />
                    </div>
                    
                    {formation.category === 'nutrition' && (
                      <Link 
                        to="/premium" 
                        className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-2xl text-center transition duration-300 transform hover:scale-105 shadow-lg"
                      >
                        ⭐ Ou Premium Gold
                      </Link>
                    )}
                    
                    {formation.category === 'manifestation' && (
                      <Link 
                        to="/premium" 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-2xl text-center transition duration-300 transform hover:scale-105 shadow-lg"
                      >
                        ✨ Ou Premium Argent
                      </Link>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Message d'information si pas d'accès */}
        {!canAccessFormation() && formation.price > 0 && (
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-3xl p-6 mb-8 shadow-lg">
            <div className="flex items-start">
              <div className="text-yellow-500 mr-4 mt-1">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-yellow-800 mb-3">
                  🔒 Formation Premium
                </h3>
                <p className="text-yellow-700 mb-4 text-lg">
                  Cette formation nécessite un achat séparé ou un abonnement premium pour y accéder.
                </p>
                <div className="bg-yellow-100 rounded-2xl p-4">
                  <p className="text-yellow-800 font-semibold">
                    💡 <strong>Astuce :</strong> {formation.category === 'nutrition' 
                      ? 'Avec Premium Gold, vous accédez à toutes les formations nutrition à vie !'
                      : 'Avec Premium Argent, vous accédez à toutes les formations manifestation !'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Liste des vidéos */}
        <div id="videos" className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">📹</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Contenu de la formation
            </h2>
            <p className="text-gray-600">
              {videos.length} vidéos • {formation.duration} de contenu
            </p>
          </div>
          
          {videos.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-500 text-lg">
                Aucune vidéo disponible pour cette formation.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {videos.map((video, index) => {
                const unlocked = isVideoUnlocked(video, index);
                const hasAccess = canAccessFormation();
                
                return (
                  <div 
                    key={video._id} 
                    className={`flex items-center p-6 border-2 rounded-2xl transition-all duration-300 ${
                      unlocked && hasAccess 
                        ? 'border-blue-200 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md' 
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    {/* Numéro de la vidéo */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold mr-6 ${
                      unlocked && hasAccess ? 'bg-blue-600' : 'bg-gray-400'
                    }`}>
                      {index + 1}
                    </div>
                    
                    {/* Contenu de la vidéo */}
                    <div className="flex-grow">
                      <h3 className={`text-lg font-bold mb-2 ${
                        unlocked && hasAccess ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {video.title}
                      </h3>
                      <p className={`text-sm ${
                        unlocked && hasAccess ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {video.description?.substring(0, 150)}...
                      </p>
                      
                      {/* Indicateurs de progression si connecté */}
                      {video.userProgress !== undefined && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                            <span>Progression</span>
                            <span>{Math.round(video.userProgress)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${video.userProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Bouton d'action */}
                    <div className="flex-shrink-0 ml-6">
                      {unlocked && hasAccess ? (
                        <Link 
                          to={`/video/${video._id}`}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-2xl font-semibold transition duration-300 transform hover:scale-105 shadow-lg"
                        >
                          {video.completed ? '✅ Revoir' : '▶️ Regarder'}
                        </Link>
                      ) : !hasAccess ? (
                        <span className="bg-yellow-100 text-yellow-800 px-6 py-3 rounded-2xl font-semibold shadow-lg">
                          🔒 Achat requis
                        </span>
                      ) : (
                        <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-2xl font-semibold shadow-lg">
                          ⏳ Verrouillée
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section retour */}
        <div className="mt-8 text-center">
          <Link 
            to="/formations" 
            className="inline-flex items-center bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-3 px-6 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg"
          >
            ← Retour aux formations
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FormationDetail;