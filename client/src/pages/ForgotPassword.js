import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API_URL from '../config/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('📧 Email de réinitialisation envoyé ! Vérifiez votre boîte de réception.');
      } else {
        setError(data.message || 'Une erreur est survenue');
      }
    } catch (err) {
      setError('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">🔑</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Mot de passe oublié ?
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Pas de panique ! On va arranger ça ensemble en quelques clics 😊
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Saisissez votre <strong>adresse email</strong> et vous recevrez un lien pour créer un <em>nouveau mot de passe sécurisé</em> !
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Formulaire de récupération - Style harmonisé */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-8 md:p-12 border border-blue-100 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">📧</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Récupération de mot de passe</h2>
            <p className="text-lg text-gray-600">On vous envoie un lien magique !</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* MESSAGES SUCCESS/ERROR - Style harmonisé */}
            {error && (
              <div className="bg-gradient-to-r from-red-100 to-pink-100 border-l-4 border-red-400 p-4 rounded-lg">
                <div className="flex items-center">
                  <div className="text-red-400 text-xl mr-3">⚠️</div>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            )}

            {message && (
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-l-4 border-green-400 p-4 rounded-lg">
                <div className="flex items-center">
                  <div className="text-green-400 text-xl mr-3">✅</div>
                  <p className="text-green-700 font-medium">{message}</p>
                </div>
              </div>
            )}
            
            {/* Champ Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                📧 Votre adresse email
              </label>
              <input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white font-bold rounded-2xl text-lg transition duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              {isLoading ? (
                <div className="flex items-center justify-center text-white">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  <span className="text-white font-bold">Envoi en cours...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center text-white">
                  <span className="mr-2">🚀</span>
                  <span className="text-white font-bold">Envoyer le lien de récupération</span>
                  <span className="ml-2">✨</span>
                </div>
              )}
            </button>
          </form>
          
          {/* Liens de navigation */}
          <div className="mt-8">
            <div className="bg-gradient-to-r from-gray-100 to-blue-100 rounded-2xl p-6 border-l-4 border-gray-400">
              <p className="text-gray-700 mb-4 text-center">
                🤔 <strong>Vous vous souvenez maintenant ?</strong>
              </p>
              <div className="text-center space-y-3">
                <Link 
                  to="/login" 
                  className="block bg-gradient-to-r from-gray-400 to-blue-400 text-white font-bold py-3 px-6 rounded-2xl hover:from-gray-500 hover:to-blue-500 transition duration-300 transform hover:scale-105"
                >
                  ← Retour à la connexion
                </Link>
                <Link 
                  to="/register" 
                  className="block bg-gradient-to-r from-green-400 to-emerald-400 text-white font-bold py-3 px-6 rounded-2xl hover:from-green-500 hover:to-emerald-500 transition duration-300 transform hover:scale-105"
                >
                  🌟 Créer un nouveau compte
                </Link>
              </div>
            </div>
          </div>

          {/* Message informatif */}
          <div className="mt-6 text-center">
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 border-l-4 border-yellow-400">
              <p className="text-gray-700 mb-2">
                💡 <strong>Bon à savoir :</strong>
              </p>
              <ul className="text-sm text-gray-600 space-y-1 text-left">
                <li>• Le lien expire dans 1 heure</li>
                <li>• Vérifiez vos spams si besoin</li>
                <li>• Un seul lien actif à la fois</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ForgotPassword;