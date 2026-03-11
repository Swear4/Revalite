import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import API_URL from '../config/api';

const AperosListing = () => {
  const [aperos, setAperos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAperos();
  }, []);

  const fetchAperos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/aperos/upcoming`);
      
      // Vérifier si la réponse est OK avant de parser le JSON
      if (response.ok) {
        const data = await response.json();
        setAperos(Array.isArray(data) ? data : []);
      } else {
        console.error('Erreur API:', response.status, response.statusText);
        setError('Impossible de charger les apéros');
        setAperos([]);
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors du chargement');
      setAperos([]);
    } finally {
      setLoading(false);
    }
  };

  const aperosSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "Apéros Visionnaires Pornic",
    "description": "Soirées conviviales mêlant bien-être, manifestation et networking à Pornic",
    "location": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pornic",
        "addressCountry": "FR"
      }
    },
    "organizer": {
      "@type": "Person",
      "name": "Céline"
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-xl">Chargement des apéros...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-3xl font-bold mb-4">Oups !</h1>
          <p className="text-xl mb-8">{error}</p>
          <Link 
            to="/contact" 
            className="bg-white text-purple-600 font-bold py-3 px-8 rounded-2xl hover:bg-gray-100 transition duration-300"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500">
      <SEOHead
        title="Apéros Visionnaires Pornic | Soirées Bien-être & Manifestation - Céline"
        description="🥂 Rejoignez nos apéros visionnaires à Pornic ! Soirées unique mêlant bien-être, manifestation et convivialité. Réservez votre place !"
        keywords="apéros visionnaires pornic, événements bien-être pornic, soirée manifestation, networking pornic, apéro healthy"
        canonicalUrl="https://votre-site.com/aperos"
        schema={aperosSchema}
      />
      
      <section className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-12">
            <div className="text-6xl mb-4 animate-bounce">🥂</div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Apéros Visionnaires
            </h1>
            <p className="text-xl opacity-90">
              Rejoignez-nous pour des soirées conviviales et inspirantes !
            </p>
            <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto mt-6">
              <p className="text-base md:text-lg leading-relaxed">
                Tous les <strong>vendredis soir</strong>, on se retrouve à Pornic pour des apéros uniques 
                mêlant <em>bien-être</em>, <em>manifestation</em> et <em>convivialité</em> ! ✨
              </p>
            </div>
          </div>

          {aperos.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
              <div className="text-6xl mb-4">📅</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Aucun apéro programmé</h2>
              <p className="text-gray-600 mb-6">Les prochaines dates seront bientôt annoncées !</p>
              <div className="space-y-4">
                <Link 
                  to="/contact"
                  className="block bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition duration-300"
                >
                  Être notifié(e) des prochaines dates
                </Link>
                <p className="text-gray-500 text-sm">
                  En attendant, découvrez nos autres activités gratuites ! 👇
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    to="/contact"
                    className="bg-cyan-500 text-white font-bold py-2 px-6 rounded-xl hover:bg-cyan-600 transition duration-300"
                  >
                    🌊 Marches côtières (gratuit)
                  </Link>
                  <Link 
                    to="/nutrition"
                    className="bg-green-500 text-white font-bold py-2 px-6 rounded-xl hover:bg-green-600 transition duration-300"
                  >
                    🥗 Vidéos nutrition
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aperos.map((apero) => {
                const isFullyBooked = apero.availableSpots <= 0;
                const isPastEvent = new Date(apero.date) < new Date();
                
                return (
                  <div key={apero._id} className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
                    <div className="relative">
                      <img 
                        src={apero.imageUrl} 
                        alt={apero.title}
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-2xl px-3 py-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">🎯</span>
                          <span className="text-sm font-bold text-purple-600">{apero.theme}</span>
                        </div>
                      </div>
                      {isFullyBooked && (
                        <div className="absolute top-4 right-4 bg-red-500 text-white rounded-2xl px-3 py-1">
                          <span className="text-sm font-bold">COMPLET</span>
                        </div>
                      )}
                      {isPastEvent && (
                        <div className="absolute top-4 right-4 bg-gray-500 text-white rounded-2xl px-3 py-1">
                          <span className="text-sm font-bold">TERMINÉ</span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{apero.title}</h3>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">{apero.description}</p>

                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="text-lg mr-2">📅</span>
                          {new Date(apero.date).toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="text-lg mr-2">📍</span>
                          {apero.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="text-lg mr-2">👥</span>
                          {apero.availableSpots} place{apero.availableSpots > 1 ? 's' : ''} restante{apero.availableSpots > 1 ? 's' : ''}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="text-lg mr-2">💰</span>
                          {apero.price}€ par personne
                        </div>
                      </div>

                      {isPastEvent ? (
                        <div className="w-full bg-gray-200 text-gray-500 font-bold py-3 px-6 rounded-2xl text-center cursor-not-allowed">
                          Événement terminé
                        </div>
                      ) : isFullyBooked ? (
                        <div className="w-full bg-red-200 text-red-600 font-bold py-3 px-6 rounded-2xl text-center cursor-not-allowed">
                          Complet
                        </div>
                      ) : (
                        <Link 
                          to={`/apero/${apero._id}`}
                          className="w-full inline-block text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition duration-300 transform hover:scale-105"
                        >
                          🎉 Réserver ma place
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Section info supplémentaire */}
          <div className="mt-16 bg-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <div className="text-center text-white">
              <h3 className="text-2xl font-bold mb-4">À quoi s'attendre ? 🤔</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/20 rounded-2xl p-6">
                  <div className="text-3xl mb-3">🍹</div>
                  <h4 className="font-bold mb-2">Apéro healthy</h4>
                  <p className="text-sm opacity-90">Kombucha, smoothies, et petites bouchées saines</p>
                </div>
                <div className="bg-white/20 rounded-2xl p-6">
                  <div className="text-3xl mb-3">✨</div>
                  <h4 className="font-bold mb-2">Manifestation</h4>
                  <p className="text-sm opacity-90">Visualisation guidée et création de vision boards</p>
                </div>
                <div className="bg-white/20 rounded-2xl p-6">
                  <div className="text-3xl mb-3">🤝</div>
                  <h4 className="font-bold mb-2">Convivialité</h4>
                  <p className="text-sm opacity-90">Partage d'expériences dans la bienveillance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AperosListing;