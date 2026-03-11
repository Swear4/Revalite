import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!username || !email || !password || !confirmPassword) {
      setError('Veuillez remplir tous les champs');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      setIsLoading(false);
      return;
    }

    const result = await register(username, email, password);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message || 'Échec de l\'inscription');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">🌱</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Bienvenue dans l'aventure !
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Créez votre compte et commencez votre transformation bien-être dès aujourd'hui 🚀
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Rejoignez notre <strong>communauté bienveillante</strong> et accédez à un univers de <em>bien-être</em>, de <em>nutrition positive</em> et de <em>développement personnel</em> !
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Formulaire d'inscription - Style harmonisé */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-8 md:p-12 border border-green-100 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">📝</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Inscription gratuite</h2>
            <p className="text-lg text-gray-600">Rejoignez la communauté Rêv'alité</p>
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
            
            {/* Champ Nom d'utilisateur */}
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-bold text-gray-700">
                👤 Nom d'utilisateur
              </label>
              <input
                id="username"
                type="text"
                placeholder="Votre nom d'utilisateur"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>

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
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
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
                placeholder="Minimum 6 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>

            {/* Champ Confirmation mot de passe */}
            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700">
                🔐 Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirmez votre mot de passe"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
              />
            </div>
            
            {/* Bouton d'inscription moderne */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 px-6 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white font-bold rounded-2xl text-lg transition duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              {isLoading ? (
                <div className="flex items-center justify-center text-white">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  <span className="text-black font-bold">Création en cours...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center text-white">
                  <span className="mr-2">🌟</span>
                  <span className="text-black font-bold">Créer mon compte</span>
                  <span className="ml-2">🚀</span>
                </div>
              )}
            </button>
          </form>
          
          {/* Lien vers connexion */}
          <div className="mt-8">
            <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 border-l-4 border-blue-400">
              <p className="text-gray-700 mb-4 text-center">
                🔄 <strong>Déjà membre ?</strong> Reconnectez-vous à votre espace !
              </p>
              <div className="text-center">
                <Link 
                  to="/login" 
                  className="inline-block bg-gradient-to-r from-blue-400 to-indigo-400 text-white font-bold py-3 px-6 rounded-2xl hover:from-blue-500 hover:to-indigo-500 transition duration-300 transform hover:scale-105"
                >
                  🔑 Me connecter
                </Link>
              </div>
            </div>
          </div>

          {/* Message inspirant */}
          <div className="mt-6 text-center">
            <p className="text-sm text-emerald-600 italic">
              "Votre voyage vers le bien-être commence maintenant !" 🌿
            </p>
          </div>
        </section>

        {/* Avantages de s'inscrire - Style harmonisé */}
        <section className="bg-gradient-to-br from-mint-50 to-sage-100 rounded-3xl shadow-xl p-8 mt-12 border border-mint-100">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Inscription 100% gratuite</h3>
            <p className="text-lg text-gray-600">Accédez immédiatement à nos contenus de base</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🎥</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Vidéos gratuites</h4>
              <p className="text-gray-600 text-sm">Contenus nutrition et bien-être</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Conseils nutrition</h4>
              <p className="text-gray-600 text-sm">Astuces et recettes healthy</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Communauté active</h4>
              <p className="text-gray-600 text-sm">Échanges bienveillants</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
              <div className="text-4xl mb-4">💌</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">Newsletter exclusive</h4>
              <p className="text-gray-600 text-sm">Conseils hebdomadaires</p>
            </div>
          </div>

          {/* Call to action Premium */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 border-l-4 border-yellow-400 text-center">
            <div className="text-3xl mb-3">⭐</div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">Envie d'aller plus loin ?</h4>
            <p className="text-sm text-gray-600 mb-4">
              Découvrez nos formules Premium pour un accompagnement complet
            </p>
            <Link 
              to="/premium" 
              className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold py-2 px-4 rounded-xl hover:from-yellow-500 hover:to-orange-500 transition duration-300 text-sm"
            >
              ✨ Voir les formules Premium
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;