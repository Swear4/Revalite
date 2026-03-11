import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API_URL from '../config/api';

const Formations = () => {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { isAuthenticated, isPremiumUser } = useContext(AuthContext);

  useEffect(() => {
    const fetchFormations = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        const response = await fetch(`${API_URL}/api/formations`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setFormations(data);
          setError(null);
        } else {
          throw new Error('Échec de récupération des formations');
        }
      } catch (err) {
        console.error('Erreur lors du chargement des formations:', err);
        setError('Impossible de charger les formations.');
        setFormations([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFormations();
  }, [isAuthenticated]);

  const canAccessFormation = (formation) => {
    if (!formation.isPremium) return true;
    return isPremiumUser;
  };

  // Filtrer les formations par catégorie et recherche
  const filteredFormations = formations.filter(formation => {
    const matchesCategory = activeCategory === 'all' || formation.category === activeCategory;
    const matchesSearch = formation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         formation.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4">🎓</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                NOS FORMATIONS COMPLÈTES
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Approfondissez vos connaissances avec nos formations étape par étape ! 📚
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Des <strong>formations structurées</strong> pour vous accompagner dans votre transformation.
                  De la nutrition à la manifestation, découvrez des <em>programmes complets</em> pensés pour vous ! ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres et recherche - Style harmonisé */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-cream-50 to-vanilla-100 rounded-2xl shadow-xl p-6 border border-cream-100">
            {/* Barre de recherche */}
            <div className="mb-6">
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher une formation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none text-lg"
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Filtres par catégorie */}
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === 'all'
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                📚 Toutes les formations
              </button>
              <button
                onClick={() => setActiveCategory('nutrition')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === 'nutrition'
                    ? 'bg-gradient-to-r from-green-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🥗 Nutrition
              </button>
              <button
                onClick={() => setActiveCategory('manifestation')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === 'manifestation'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                ✨ Manifestation
              </button>
              <button
                onClick={() => setActiveCategory('general')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === 'general'
                    ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🎯 Général
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Statistiques - Style harmonisé */}
        <div className="bg-gradient-to-br from-sky-50 to-azure-100 rounded-3xl shadow-xl p-8 mb-12 border border-sky-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-purple-600 mb-2">{formations.length}</div>
              <p className="text-gray-600">Formations disponibles</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {formations.filter(f => f.category === 'nutrition').length}
              </div>
              <p className="text-gray-600">Formations Nutrition</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-indigo-600 mb-2">
                {formations.filter(f => f.category === 'manifestation').length}
              </div>
              <p className="text-gray-600">Formations Manifestation</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {formations.filter(f => !f.isPremium).length}
              </div>
              <p className="text-gray-600">Formations gratuites</p>
            </div>
          </div>
        </div>

        {/* Liste des formations */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            🎯 Découvrez nos formations
            {filteredFormations.length > 0 && ` (${filteredFormations.length})`}
          </h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500 mx-auto"></div>
              <p className="mt-4 text-gray-600">Chargement des formations...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 bg-red-50 rounded-2xl">
              <p className="text-red-600">{error}</p>
            </div>
          ) : filteredFormations.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <div className="text-6xl mb-4">📖</div>
              <p className="text-gray-600 text-lg">
                {searchTerm || activeCategory !== 'all' 
                  ? 'Aucune formation trouvée pour ces critères.' 
                  : 'Aucune formation disponible pour le moment.'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFormations.map((formation) => (
                <div 
                  key={formation._id} 
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
                >
                  {/* Image de la formation */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={formation.thumbnailUrl} 
                      alt={formation.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/400x200/e5e7eb/6b7280?text=Formation";
                      }}
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-2 right-2 flex flex-col gap-2">
                      {formation.isPremium && (
                        <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                          ⭐ PREMIUM
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold shadow-lg ${
                        formation.category === 'nutrition' 
                          ? 'bg-green-500 text-white' 
                          : formation.category === 'manifestation'
                          ? 'bg-purple-500 text-white'
                          : 'bg-blue-500 text-white'
                      }`}>
                        {formation.category === 'nutrition' && '🥗 Nutrition'}
                        {formation.category === 'manifestation' && '✨ Manifestation'}
                        {formation.category === 'general' && '🎯 Général'}
                      </span>
                    </div>
                    
                    {/* Informations overlay */}
                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-75 text-white px-3 py-1 rounded-full text-sm">
                      {formation.videoCount} vidéos • {formation.duration}
                    </div>
                  </div>
                  
                  {/* Contenu */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {formation.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                      {formation.description}
                    </p>
                    
                    {/* Informations formation */}
                    <div className="flex items-center justify-between mb-4 text-sm">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        formation.level === 'débutant' ? 'bg-green-100 text-green-800' :
                        formation.level === 'intermédiaire' ? 'bg-yellow-100 text-yellow-800' :
                        formation.level === 'avancé' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {formation.level}
                      </span>
                      <span className="text-gray-500">
                        {formation.category}
                      </span>
                    </div>
                    
                    {/* Prix et action */}
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-gray-900">
                        {formation.price === 0 ? (
                          <span className="text-green-600">Gratuit</span>
                        ) : (
                          `${formation.price}€`
                        )}
                      </div>
                      
                      {canAccessFormation(formation) ? (
                        <Link 
                          to={`/formation/${formation._id}`}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105"
                        >
                          Commencer
                        </Link>
                      ) : (
                        <Link 
                          to="/premium"
                          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105"
                        >
                          Débloquer
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section informative - Style harmonisé */}
        <div className="bg-gradient-to-br from-mint-50 to-sage-100 rounded-3xl shadow-xl p-8 mt-12 border border-mint-100">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">💡</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir nos formations ?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Contenu structuré</h3>
              <p className="text-gray-600 text-sm">Apprentissage progressif et logique</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">👩‍🏫</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Expertise Céline</h3>
              <p className="text-gray-600 text-sm">18 ans d'expérience à votre service</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">À votre rythme</h3>
              <p className="text-gray-600 text-sm">Accès illimité, quand vous voulez</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Bonus inclus</h3>
              <p className="text-gray-600 text-sm">Ressources et guides téléchargeables</p>
            </div>
          </div>
        </div>
      </div>

      {/* Section Call to Action - Style harmonisé */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
            <div className="text-6xl mb-6">🚀</div>
            <blockquote className="text-2xl md:text-3xl font-bold italic mb-6">
              "L'apprentissage, c'est comme un smoothie : c'est meilleur quand c'est bien dosé et savoureux !"
            </blockquote>
            <p className="text-lg opacity-90 mb-8">- Céline, votre formatrice passionnée</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <Link 
                to="/contact" 
                className="bg-white text-purple-600 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
              >
                💬 Questions sur les formations
              </Link>
              <Link 
                to="/premium" 
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-full transition duration-300 transform hover:scale-105"
              >
                ⭐ Accès Premium
              </Link>
            </div>

            <div className="bg-white/20 rounded-3xl p-6">
              <p className="text-xl font-semibold italic">
                "Chaque formation est un pas vers une meilleure version de vous-même !"
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Formations;