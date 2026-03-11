import React, { useEffect, useState, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API_URL from '../config/api';

const Success = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [planDetails, setPlanDetails] = useState(null);
  const { refreshUserData } = useContext(AuthContext);
  
  const sessionId = searchParams.get('session_id');
  const plan = searchParams.get('plan');

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const getPlanName = () => {
    switch (plan) {
      case 'silver_monthly':
        return 'Premium Argent Mensuel';
      case 'silver_yearly':
        return 'Premium Argent Annuel';
      case 'gold_lifetime':
        return 'Premium Gold (à vie)';
      default:
        return 'Premium';
    }
  };
  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setError("ID de session manquant.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/payment/verify-payment?session_id=${sessionId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        const data = await response.json();
        
        if (response.ok && data.success) {
          setPlanDetails({
            name: getPlanName(),
            amount: data.amount,
            currency: data.currency
          });
          await refreshUserData();
        } else {
          setError(data.message || "Échec de la vérification du paiement.");
        }
      } catch (err) {
        console.error('Erreur lors de la vérification du paiement:', err);
        setError("Erreur lors de la vérification du paiement.");
      } finally {
        setLoading(false);
      }
    };

    if (sessionId) {
      verifyPayment();
    } else {
      setError("Paramètres de paiement manquants.");
      setLoading(false);
    }
  }, [sessionId, refreshUserData, getPlanName]);

  

  // Page de chargement - Style harmonisé
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <section className="pt-20 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-6xl mb-4 animate-bounce">⏳</div>
                <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                  Finalisation en cours...
                </h1>
                <p className="text-base md:text-xl">
                  Nous vérifions votre paiement, un instant ! ✨
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <section className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-8 md:p-12 border border-blue-100 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mx-auto mb-6"></div>
              <p className="text-lg text-gray-600">Vérification de votre abonnement...</p>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Page d'erreur - Style harmonisé
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <section className="pt-20 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-6xl mb-4">⚠️</div>
                <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                  Une erreur est survenue
                </h1>
                <p className="text-base md:text-xl">
                  Nous n'avons pas pu finaliser votre commande 😔
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <section className="bg-gradient-to-br from-red-50 to-orange-100 rounded-3xl shadow-xl p-8 md:p-12 border border-red-100 max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-red-100 to-pink-100 border-l-4 border-red-400 p-4 rounded-lg mb-6">
              <div className="flex items-center">
                <div className="text-red-400 text-xl mr-3">⚠️</div>
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <p className="text-gray-600 mb-6">
                Pas d'inquiétude ! Nos équipes sont là pour vous aider.
              </p>
              
              <Link 
                to="/premium" 
                className="block w-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-4 px-6 rounded-2xl hover:from-pink-600 hover:to-red-600 transition duration-300 transform hover:scale-105 shadow-lg"
              >
                🔄 Retourner à la page Premium
              </Link>
              
              <Link 
                to="/contact" 
                className="block w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold py-4 px-6 rounded-2xl hover:from-blue-600 hover:to-indigo-600 transition duration-300 transform hover:scale-105 shadow-lg"
              >
                💬 Contacter le support
              </Link>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Page de succès - Style harmonisé
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">🎉</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Félicitations !
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Bienvenue dans l'univers Premium Rêv'alité ! Votre transformation commence maintenant ✨
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Votre abonnement <strong>{planDetails?.name}</strong> est maintenant actif ! 
                  Accédez à tous vos <em>contenus exclusifs</em> et commencez votre <em>parcours personnalisé</em>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-12">
        {/* Récapitulatif de commande - Style harmonisé */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-8 md:p-12 border border-green-100">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">📋</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Récapitulatif de votre commande</h2>
          </div>

          <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-l-4 border-green-400 p-6 rounded-lg mb-6">
            <div className="text-center">
              <div className="text-green-400 text-3xl mb-3">✅</div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Paiement confirmé !</h3>
              <p className="text-green-700">Votre abonnement est maintenant actif</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="text-2xl mr-3">⭐</span>
                Votre formule
              </h4>
              <p className="text-2xl font-bold text-emerald-600 mb-2">{planDetails?.name}</p>
              <p className="text-gray-600">Accès immédiat à tous vos contenus</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="text-2xl mr-3">💳</span>
                Montant payé
              </h4>
              <p className="text-2xl font-bold text-emerald-600 mb-2">
                {planDetails?.amount / 100} {planDetails?.currency?.toUpperCase()}
              </p>
              <p className="text-gray-600">Transaction sécurisée</p>
            </div>
          </div>
        </section>

        {/* Prochaines étapes - Style harmonisé */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-8 md:p-12 border border-blue-100">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🚀</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Prochaines étapes</h2>
            <p className="text-lg text-gray-600">Votre aventure bien-être commence maintenant !</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🎥</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Explorez vos vidéos</h3>
              <p className="text-gray-600 text-sm mb-4">Accédez à tous vos contenus premium</p>
              <Link 
                to="/nutrition" 
                className="inline-block bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300"
              >
                Voir les vidéos
              </Link>
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Formations complètes</h3>
              <p className="text-gray-600 text-sm mb-4">Parcours structurés et progressifs</p>
              <Link 
                to="/formations" 
                className="inline-block bg-purple-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-600 transition duration-300"
              >
                Commencer
              </Link>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Manifestation</h3>
              <p className="text-gray-600 text-sm mb-4">Techniques avancées de visualisation</p>
              <Link 
                to="/manifestation" 
                className="inline-block bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300"
              >
                Découvrir
              </Link>
            </div>
          </div>
        </section>

        {/* Message de bienvenue - Style harmonisé */}
        <section className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-8 md:p-12 text-white shadow-xl">
          <div className="text-center">
            <div className="text-6xl mb-6">💝</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Merci de nous faire confiance !
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl">
              <p>
                Vous venez de franchir une étape importante dans votre parcours bien-être.
              </p>
              <div className="bg-white/20 rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-semibold italic">
                  "Chaque grand voyage commence par un premier pas. Vous venez de faire le vôtre !"
                </p>
                <p className="text-lg mt-4">
                  - Céline, votre coach bien-être 🌈
                </p>
              </div>
              <p>
                Si vous avez la moindre question, n'hésitez pas à nous contacter. 
                Nous sommes là pour vous accompagner ! 💜
              </p>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/" 
                className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
              >
                🏠 Retour à l'accueil
              </Link>
              <Link 
                to="/contact" 
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
              >
                💬 Nous contacter
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Success;