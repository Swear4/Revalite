import React, { useState, useEffect, useCallback, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API_URL from '../config/api';

const AperoReservation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useContext(AuthContext);
  
  const [apero, setApero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.username || '',
    email: user?.email || '',
    phone: '',
    message: ''
  });
  const fetchApero = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/aperos/${id}`);
      if (response.ok) {
        const data = await response.json();
        setApero(data);
      } else {
        setError('Apéro non trouvé');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchApero();
  }, [fetchApero]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate(`/login?redirect=/apero/${id}`);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/aperos/reserve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          aperoId: id,
          ...formData
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Rediriger vers Stripe Checkout
        const stripe = window.Stripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);
        const { error } = await stripe.redirectToCheckout({
          sessionId: data.sessionId
        });

        if (error) {
          console.error('Erreur Stripe:', error);
          setError('Erreur lors de la redirection vers le paiement');
        }
      } else {
        setError(data.message || 'Erreur lors de la réservation');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors de la réservation');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl">Chargement de l'apéro...</p>
        </div>
      </div>
    );
  }

  if (error || !apero) {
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
            Retour aux apéros
          </Link>
        </div>
      </div>
    );
  }

  const isFullyBooked = apero.availableSpots <= 0;
  const isPastEvent = new Date(apero.date) < new Date();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500">
      {/* Hero Section */}
      <section className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-8">
            <Link 
              to="/contact" 
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition duration-300"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retour aux apéros
            </Link>
            
            <div className="text-6xl mb-4 animate-bounce">🥂</div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Réservation Apéro Visionnaire
            </h1>
            <p className="text-xl opacity-90">
              Rejoignez-nous pour une soirée conviviale et inspirante !
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Détails de l'apéro */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="relative mb-6">
              <img 
                src={apero.imageUrl} 
                alt={apero.title}
                className="w-full h-64 object-cover rounded-2xl"
                onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">🎯</span>
                  <span className="font-bold text-gray-800">{apero.theme}</span>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">{apero.title}</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">{apero.description}</p>

            {/* Informations pratiques */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">📅</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">
                    {new Date(apero.date).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="text-sm text-gray-600">
                    À {new Date(apero.date).toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{apero.location}</p>
                  <p className="text-sm text-gray-600">{apero.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">👥</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">
                    {apero.availableSpots} place{apero.availableSpots > 1 ? 's' : ''} restante{apero.availableSpots > 1 ? 's' : ''}
                  </p>
                  <p className="text-sm text-gray-600">
                    {apero.reservedSpots}/{apero.maxParticipants} participants
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">💰</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{apero.price}€ par personne</p>
                  <p className="text-sm text-gray-600">Paiement sécurisé</p>
                </div>
              </div>
            </div>

            {isFullyBooked && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">😔</span>
                  <div>
                    <h3 className="font-bold text-red-800">Complet !</h3>
                    <p className="text-red-600 text-sm">Cet apéro affiche complet. Surveillez nos prochaines dates !</p>
                  </div>
                </div>
              </div>
            )}

            {isPastEvent && (
              <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">⏰</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Événement passé</h3>
                    <p className="text-gray-600 text-sm">Cet apéro a déjà eu lieu. Consultez nos prochaines dates !</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Formulaire de réservation */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Réserver ma place</h3>
              <p className="text-gray-600">Quelques informations pour finaliser</p>
            </div>

            {!isAuthenticated ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🔐</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Connexion requise</h3>
                <p className="text-gray-600 mb-6">Vous devez être connecté pour réserver votre place.</p>
                <Link 
                  to={`/login?redirect=/apero/${id}`}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition duration-300"
                >
                  Se connecter
                </Link>
              </div>
            ) : isFullyBooked || isPastEvent ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🚫</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {isPastEvent ? 'Événement terminé' : 'Réservations fermées'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {isPastEvent 
                    ? 'Cet apéro a déjà eu lieu.' 
                    : 'Toutes les places sont réservées pour cet apéro.'
                  }
                </p>
                <Link 
                  to="/contact"
                  className="bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold py-3 px-8 rounded-2xl hover:from-gray-600 hover:to-gray-700 transition duration-300"
                >
                  Voir les prochains apéros
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-2xl">
                    <p className="text-red-600 font-medium">{error}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      👤 Votre nom *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                      placeholder="Votre nom complet"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      📧 Votre email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    📱 Votre téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                    placeholder="06 12 34 56 78"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    💭 Un petit mot ? (optionnel)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 resize-none text-gray-900"
                    placeholder="Dites-nous ce qui vous motive à venir ✨"
                  />
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <span className="text-xl mr-2">💳</span>
                    Récapitulatif de votre réservation
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Apéro Visionnaire :</span>
                      <span className="font-semibold">{apero.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date :</span>
                      <span className="font-semibold">
                        {new Date(apero.date).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prix :</span>
                      <span className="font-semibold">{apero.price}€</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total :</span>
                      <span className="text-purple-600">{apero.price}€</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-2xl text-lg hover:from-purple-600 hover:to-pink-600 transition duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {submitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                      Redirection vers le paiement...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <span className="text-2xl mr-3">🎉</span>
                      Réserver & Payer ({apero.price}€)
                      <span className="text-2xl ml-3">✨</span>
                    </div>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Paiement sécurisé par Stripe. Vous recevrez une confirmation par email après le paiement.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AperoReservation;