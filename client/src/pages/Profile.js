import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, isAuthenticated, loading, logout, upgradeToPremium } = useContext(AuthContext);
  const [upgradeMessage, setUpgradeMessage] = useState('');
  const [upgradeError, setUpgradeError] = useState('');
  const [isUpgrading, setIsUpgrading] = useState(false);

  if (loading) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-blue mx-auto"></div>
        <p className="mt-4">Chargement du profil...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    setUpgradeMessage('');
    setUpgradeError('');
    
    const result = await upgradeToPremium();
    
    if (result.success) {
      setUpgradeMessage('Mise à niveau vers Premium réussie !');
    } else {
      setUpgradeError(result.message || 'Échec de la mise à niveau. Veuillez réessayer.');
    }
    
    setIsUpgrading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-gray-800 p-6">
          <h1 className="text-2xl font-bold text-white">Mon Profil</h1>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Informations du compte</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Nom d'utilisateur</p>
                <p className="font-medium">{user?.username}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Membre depuis</p>
                <p className="font-medium">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Type de compte</p>
                <p className="font-medium">
                  {user?.premiumGold ? (
                    <span className="text-yellow-500 font-bold">⭐ Premium Gold</span>
                  ) : user?.isPremium ? (
                    <span className="text-pink-500 font-bold">⚡ Premium Argent</span>
                  ) : (
                    <span>🆓 Standard</span>
                  )}
                </p>
              </div>
            </div>
          </div>
          
          {!user?.isPremium && (
            <div className="mb-6 p-4 bg-gray-100 rounded-lg">
              <h2 className="text-lg font-semibold mb-2">Passer à Premium</h2>
              <p className="text-gray-600 mb-4">
                Débloquez toutes les vidéos premium et profitez du contenu exclusif.
              </p>
              
              {upgradeMessage && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
                  <span>{upgradeMessage}</span>
                </div>
              )}
              
              {upgradeError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                  <span>{upgradeError}</span>
                </div>
              )}
              
              <button
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
                onClick={handleUpgrade}
                disabled={isUpgrading}
              >
                {isUpgrading ? 'Traitement en cours...' : 'Passer à Premium'}
              </button>
            </div>
          )}
          
          <div className="border-t pt-6 mt-6 flex justify-between">
            <Link
              to="/"
              className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              Retour à l'accueil
            </Link>
            
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;