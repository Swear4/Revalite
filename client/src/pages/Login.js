import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    const result = await login(email, password);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message || 'Échec de la connexion');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">🌟</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Bon retour parmi nous !
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Connectez-vous pour accéder à votre espace bien-être personnalisé ✨
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Retrouvez vos <strong>vidéos favorites</strong>, vos <strong>formations en cours</strong> et continuez votre <em>voyage vers le bien-être</em> !
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Formulaire de connexion - Style harmonisé */}
        <section className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-3xl shadow-xl p-8 md:p-12 border border-purple-100 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🔐</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Connexion</h2>
            <p className="text-lg text-gray-600">Accédez à votre espace personnel</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-gradient-to-r from-red-100 to-pink-100 border-l-4 border-red-400 p-4 rounded-lg">
                <div className="flex items-center">
                  <div className="text-red-400 text-xl mr-3">⚠️</div>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            )}
            
            {/* Champ Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                📧 Adresse email
              </label>
              <input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>
            
            {/* Champ Mot de passe */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-gray-700">
                🔒 Mot de passe
              </label>
              <input
                id="password"
                type="password"
                placeholder="Tapez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>

            <div className="text-center">
              <Link 
                to="/forgot-password" 
                className="text-purple-600 hover:text-purple-500 font-medium"
              >
                🤔 Mot de passe oublié ?
              </Link>
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white font-bold rounded-2xl text-lg transition duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              {isLoading ? (
                <div className="flex items-center justify-center text-white">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  <span className="text-black font-bold">Connexion en cours...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center text-white">
                  <span className="mr-2">✨</span>
                  <span className="text-blue font-bold">Se connecter</span>
                  <span className="ml-2">🚀</span>
                </div>
              )}
            </button>
          </form>
          
          {/* Lien vers inscription */}
          <div className="mt-8">
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 border-l-4 border-orange-400">
              <p className="text-gray-700 mb-4 text-center">
                🎯 <strong>Première visite ?</strong> Rejoignez notre communauté bien-être !
              </p>
              <div className="text-center">
                <Link 
                  to="/register" 
                  className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold py-3 px-6 rounded-2xl hover:from-yellow-500 hover:to-orange-500 transition duration-300 transform hover:scale-105"
                >
                  🌈 Créer mon compte gratuit
                </Link>
              </div>
            </div>
          </div>

          {/* Message inspirant */}
          <div className="mt-6 text-center">
            <p className="text-sm text-purple-600 italic">
              "Chaque connexion est un pas vers votre meilleure version !" ✨
            </p>
          </div>
        </section>

        {/* Avantages de se connecter - Style harmonisé */}
        <section className="bg-gradient-to-br from-mint-50 to-sage-100 rounded-3xl shadow-xl p-8 mt-12 border border-mint-100">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Pourquoi se connecter ?</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🎥</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Vidéos exclusives</h4>
              <p className="text-gray-600 text-sm">Accès à tous vos contenus favoris</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Formations premium</h4>
              <p className="text-gray-600 text-sm">Votre progression sauvegardée</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Communauté bienveillante</h4>
              <p className="text-gray-600 text-sm">Échanges et soutien mutuel</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">✨</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Suivi personnalisé</h4>
              <p className="text-gray-600 text-sm">Votre parcours unique</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;