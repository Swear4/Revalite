import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import API_URL from '../config/api';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tokenValid, setTokenValid] = useState(true);
  const [resetSuccess, setResetSuccess] = useState(false);

  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setTokenValid(false);
      setError('Token de réinitialisation manquant');
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setResetSuccess(true);
        setMessage('✅ Mot de passe réinitialisé avec succès !');
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        if (response.status === 400 && data.message.includes('token')) {
          setTokenValid(false);
        }
        setError(data.message || 'Une erreur est survenue');
      }
    } catch (err) {
      setError('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  // Page d'erreur token invalide - Style harmonisé
  if (!tokenValid) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <section className="pt-20 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-6xl mb-4">❌</div>
                <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                  Lien invalide ou expiré
                </h1>
                <p className="text-base md:text-xl">
                  Ce lien de réinitialisation n'est plus valide 😔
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
                <p className="text-red-700 font-medium">Les liens expirent après 1 heure pour votre sécurité</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <Link
                to="/forgot-password"
                className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl hover:from-blue-600 hover:to-purple-700 transition duration-300 transform hover:scale-105"
              >
                🔄 Demander un nouveau lien
              </Link>
              
              <Link
                to="/login"
                className="block w-full bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold py-4 px-6 rounded-2xl hover:from-gray-600 hover:to-gray-700 transition duration-300 transform hover:scale-105"
              >
                ← Retour à la connexion
              </Link>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Page de succès - Style harmonisé
  if (resetSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <section className="pt-20 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-6xl mb-4 animate-bounce">🎉</div>
                <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                  Mot de passe mis à jour !
                </h1>
                <p className="text-base md:text-xl">
                  Parfait ! Votre nouveau mot de passe est prêt ✨
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <section className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-8 md:p-12 border border-green-100 max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-l-4 border-green-400 p-4 rounded-lg mb-6">
              <div className="flex items-center">
                <div className="text-green-400 text-xl mr-3">✅</div>
                <p className="text-green-700 font-medium">Mot de passe réinitialisé avec succès !</p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold mb-6 text-gray-700">🚀 Redirection automatique dans 3 secondes...</p>
              <div className="animate-pulse mb-6">
                <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
              </div>
              
              <Link
                to="/login"
                className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 px-8 rounded-2xl hover:from-green-600 hover:to-emerald-700 transition duration-300 transform hover:scale-105 shadow-lg"
              >
                ✨ Se connecter maintenant
              </Link>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Formulaire principal - Style harmonisé
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">🔐</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Nouveau mot de passe
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Choisissez un mot de passe sécurisé pour protéger votre compte 🛡️
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Créez un <strong>mot de passe fort</strong> avec des lettres, chiffres et caractères spéciaux pour une <em>sécurité maximale</em> !
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Formulaire - Style harmonisé */}
        <section className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-3xl shadow-xl p-8 md:p-12 border border-purple-100 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🔒</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Réinitialisation</h2>
            <p className="text-lg text-gray-600">Définissez votre nouveau mot de passe</p>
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

            {/* Nouveau mot de passe */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-gray-700">
                🔒 Nouveau mot de passe
              </label>
              <input
                id="password"
                type="password"
                placeholder="Minimum 6 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>

            {/* Confirmation mot de passe */}
            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700">
                🔐 Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Retapez votre mot de passe"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>

            {/* Indicateur de force du mot de passe */}
            {password && (
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-700">Force du mot de passe :</div>
                <div className="flex space-x-1">
                  <div className={`h-2 flex-1 rounded ${password.length >= 6 ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  <div className={`h-2 flex-1 rounded ${password.length >= 8 ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  <div className={`h-2 flex-1 rounded ${/[A-Z]/.test(password) ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  <div className={`h-2 flex-1 rounded ${/[0-9]/.test(password) ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                </div>
                <div className="text-xs text-gray-500">
                  Conseils : 8+ caractères, majuscules, chiffres
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || password !== confirmPassword}
              className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white font-bold rounded-2xl text-lg transition duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              {isLoading ? (
                <div className="flex items-center justify-center text-white">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  <span className="text-white font-bold">Mise à jour...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center text-white">
                  <span className="mr-2">🔄</span>
                  <span className="text-white font-bold">Réinitialiser le mot de passe</span>
                  <span className="ml-2">✨</span>
                </div>
              )}
            </button>
          </form>

          {/* Conseils de sécurité */}
          <div className="mt-8">
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 border-l-4 border-blue-400">
              <p className="text-gray-700 mb-4">
                🛡️ <strong>Conseils de sécurité :</strong>
              </p>
              <ul className="text-sm text-gray-600 space-y-1 text-left">
                <li>• Utilisez un mot de passe unique</li>
                <li>• Mélangez lettres, chiffres et symboles</li>
                <li>• Ne le partagez avec personne</li>
                <li>• Évitez les informations personnelles</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ResetPassword;