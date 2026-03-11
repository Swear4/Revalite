import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import API_URL from '../config/api';

const Settings = () => {
  const { user, isAuthenticated, refreshUserData } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      newVideos: true,
      promotions: true,
      newsletter: true
    },
    privacy: {
      profileVisible: false,
      showProgress: true,
      analyticsOptOut: false
    },
    preferences: {
      theme: 'light',
      language: 'fr',
      videoQuality: 'auto'
    }
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');

  useEffect(() => {
    if (user?.settings) {
      setSettings(user.settings);
    }
    setLoading(false);
  }, [user]);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const handleSettingsChange = (category, setting, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const saveSettings = async () => {
    setSaving(true);
    setError('');
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/auth/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ settings })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Paramètres sauvegardés avec succès !');
        await refreshUserData();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setError(data.message || 'Erreur lors de la sauvegarde');
      }
    } catch (err) {
      setError('Erreur de connexion');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError('Les nouveaux mots de passe ne correspondent pas');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setError('Le nouveau mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Mot de passe modifié avec succès !');
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        setTimeout(() => setMessage(''), 3000);
      } else {
        setError(data.message || 'Erreur lors du changement de mot de passe');
      }
    } catch (err) {
      setError('Erreur de connexion');
    }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) {
      setError('Veuillez entrer votre mot de passe pour confirmer');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/auth/account`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ password: deletePassword })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
      } else {
        setError(data.message || 'Erreur lors de la suppression du compte');
      }
    } catch (err) {
      setError('Erreur de connexion');
    }
  };

  // Loading state modernisé
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
            <p className="text-white text-lg font-medium">Chargement de vos paramètres...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-3xl shadow-xl overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">⚙️</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Paramètres de votre compte
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Personnalisez votre expérience Rêv'alité selon vos préférences ✨
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Contrôlez votre <strong>confidentialité</strong>, vos <strong>notifications</strong> et adaptez l'interface à vos <em>besoins</em> !
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-8">
        
        {/* Messages d'état - Style harmonisé */}
        {message && (
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-l-4 border-green-400 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-green-400 text-xl mr-3">✅</div>
              <p className="text-green-700 font-medium">{message}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-gradient-to-r from-red-100 to-pink-100 border-l-4 border-red-400 p-4 rounded-lg">
            <div className="flex items-center">
              <div className="text-red-400 text-xl mr-3">⚠️</div>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Informations du compte - Modernisé */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-8 md:p-12 border border-blue-100">
          <div className="flex items-center mb-8">
            <div className="text-5xl mr-6">👤</div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Mon profil</h2>
              <p className="text-lg text-gray-600">Informations de votre compte</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Carte Nom d'utilisateur */}
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">👨‍💻</div>
                <h3 className="text-lg font-bold text-gray-800">Nom d'utilisateur</h3>
              </div>
              <p className="text-xl font-semibold text-indigo-600">{user?.username}</p>
            </div>

            {/* Carte Email */}
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">📧</div>
                <h3 className="text-lg font-bold text-gray-800">Adresse email</h3>
              </div>
              <p className="text-xl font-semibold text-indigo-600">{user?.email}</p>
            </div>

            {/* Carte Statut Premium */}
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">🏆</div>
                <h3 className="text-lg font-bold text-gray-800">Statut du compte</h3>
              </div>
              <div className="text-lg font-semibold">
                {user?.isPremiumGold && user?.isPremiumSilver ? (
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm">
                    💎 Premium VIP (Gold + Silver)
                  </span>
                ) : user?.isPremiumGold ? (
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm">
                    ⭐ Premium Gold
                  </span>
                ) : user?.isPremiumSilver ? (
                  <span className="bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-2 rounded-full text-sm">
                    ⚡ Premium Silver
                  </span>
                ) : (
                  <span className="bg-gradient-to-r from-gray-400 to-gray-500 text-white px-4 py-2 rounded-full text-sm">
                    🆓 Gratuit
                  </span>
                )}
              </div>
            </div>

            {/* Carte Membre depuis */}
            <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">📅</div>
                <h3 className="text-lg font-bold text-gray-800">Membre depuis</h3>
              </div>
              <p className="text-xl font-semibold text-indigo-600">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : 'N/A'}
              </p>
            </div>
          </div>
        </section>

        {/* Grid moderne pour les paramètres */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Notifications - Modernisé */}
          <section className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-8 border border-green-100">
            <div className="flex items-center mb-8">
              <div className="text-4xl mr-4">🔔</div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Notifications</h2>
                <p className="text-gray-600">Gérez vos préférences de communication</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Toggle moderne Email */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">📧</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Notifications par email</h3>
                      <p className="text-sm text-gray-500">Recevoir des emails de notification</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.notifications.email}
                      onChange={(e) => handleSettingsChange('notifications', 'email', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>

              {/* Toggle Nouvelles vidéos */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">🎥</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Nouvelles vidéos</h3>
                      <p className="text-sm text-gray-500">Être notifié des nouvelles vidéos</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.notifications.newVideos}
                      onChange={(e) => handleSettingsChange('notifications', 'newVideos', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>

              {/* Toggle Promotions */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">🎁</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Promotions</h3>
                      <p className="text-sm text-gray-500">Recevoir les offres spéciales</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.notifications.promotions}
                      onChange={(e) => handleSettingsChange('notifications', 'promotions', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>

              {/* Toggle Newsletter */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">💌</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Newsletter</h3>
                      <p className="text-sm text-gray-500">Conseils bien-être hebdomadaires</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.notifications.newsletter}
                      onChange={(e) => handleSettingsChange('notifications', 'newsletter', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* Confidentialité - Modernisé */}
          <section className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-3xl shadow-xl p-8 border border-purple-100">
            <div className="flex items-center mb-8">
              <div className="text-4xl mr-4">🔒</div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Confidentialité</h2>
                <p className="text-gray-600">Contrôlez vos données personnelles</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Toggle Profil visible */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">👁️</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Profil visible</h3>
                      <p className="text-sm text-gray-500">Permettre aux autres de voir votre profil</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.privacy.profileVisible}
                      onChange={(e) => handleSettingsChange('privacy', 'profileVisible', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                  </label>
                </div>
              </div>

              {/* Toggle Progression */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">📊</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Afficher la progression</h3>
                      <p className="text-sm text-gray-500">Montrer votre progression aux autres</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.privacy.showProgress}
                      onChange={(e) => handleSettingsChange('privacy', 'showProgress', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                  </label>
                </div>
              </div>

              {/* Toggle Analytics */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">📈</div>
                    <div>
                      <h3 className="font-bold text-gray-900">Refuser les analytics</h3>
                      <p className="text-sm text-gray-500">Ne pas participer aux analyses anonymes</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.privacy.analyticsOptOut}
                      onChange={(e) => handleSettingsChange('privacy', 'analyticsOptOut', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                  </label>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Préférences - Section complète */}
        <section className="bg-gradient-to-br from-orange-50 to-yellow-100 rounded-3xl shadow-xl p-8 border border-orange-100">
          <div className="flex items-center mb-8">
            <div className="text-4xl mr-4">🎨</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Préférences</h2>
              <p className="text-gray-600">Personnalisez votre expérience</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sélecteur Thème moderne */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">🌙</div>
                <h3 className="text-lg font-bold text-gray-800">Thème de l'interface</h3>
              </div>
              <select
                value={settings.preferences.theme}
                onChange={(e) => handleSettingsChange('preferences', 'theme', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-200 transition duration-300 bg-white text-gray-900"
              >
                <option value="light">🌞 Thème clair</option>
                <option value="dark">🌙 Thème sombre</option>
                <option value="auto">🔄 Automatique</option>
              </select>
            </div>
            
            {/* Sélecteur Qualité vidéo moderne */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-2xl mr-3">📺</div>
                <h3 className="text-lg font-bold text-gray-800">Qualité vidéo</h3>
              </div>
              <select
                value={settings.preferences.videoQuality}
                onChange={(e) => handleSettingsChange('preferences', 'videoQuality', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-200 transition duration-300 bg-white text-gray-900"
              >
                <option value="auto">🔄 Automatique</option>
                <option value="hd">📺 Haute définition</option>
                <option value="sd">📱 Définition standard</option>
              </select>
            </div>
          </div>
        </section>

        {/* Bouton de sauvegarde moderne */}
        <div className="text-center">
          <button
            onClick={saveSettings}
            disabled={saving}
            className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white font-bold py-4 px-8 rounded-2xl text-lg transition duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          >
            {saving ? (
              <div className="flex items-center text-white">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                <span className="text-white font-bold">Sauvegarde en cours...</span>
              </div>
            ) : (
              <div className="flex items-center text-white">
                <span className="mr-2">💾</span>
                <span className="text-white font-bold">Sauvegarder les paramètres</span>
                <span className="ml-2">✨</span>
              </div>
            )}
          </button>
        </div>

        {/* Changement de mot de passe - Modernisé */}
        <section className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-3xl shadow-xl p-8 border border-blue-100">
          <div className="flex items-center mb-8">
            <div className="text-4xl mr-4">🔐</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Sécurité</h2>
              <p className="text-gray-600">Modifiez votre mot de passe</p>
            </div>
          </div>
          
          <form onSubmit={handlePasswordChange} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                🔒 Mot de passe actuel
              </label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
                placeholder="Tapez votre mot de passe actuel"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  🆕 Nouveau mot de passe
                </label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
                  placeholder="Minimum 6 caractères"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  🔐 Confirmer le nouveau mot de passe
                </label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
                  placeholder="Retapez le nouveau mot de passe"
                  required
                />
              </div>
            </div>
            
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold py-3 px-6 rounded-2xl hover:from-blue-600 hover:to-indigo-600 transition duration-300 transform hover:scale-105 shadow-lg"
            >
              🔄 Changer le mot de passe
            </button>
          </form>
        </section>

        {/* Zone de danger - Modernisée */}
        <section className="bg-gradient-to-br from-red-50 to-pink-100 rounded-3xl shadow-xl p-8 border border-red-200">
          <div className="flex items-center mb-8">
            <div className="text-4xl mr-4">⚠️</div>
            <div>
              <h2 className="text-2xl font-bold text-red-800 mb-2">Zone de danger</h2>
              <p className="text-red-600">Actions irréversibles sur votre compte</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-red-400">
              <p className="text-red-700 mb-4">
                ⚠️ <strong>Attention :</strong> La suppression de votre compte est définitive et irréversible. Toutes vos données seront perdues.
              </p>
              
              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-3 px-6 rounded-2xl hover:from-red-600 hover:to-pink-600 transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  🗑️ Supprimer mon compte
                </button>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-red-700 mb-2">
                      🔒 Tapez votre mot de passe pour confirmer la suppression
                    </label>
                    <input
                      type="password"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-red-300 rounded-2xl focus:border-red-500 focus:ring-4 focus:ring-red-200 transition duration-300 bg-white text-gray-900 placeholder-gray-500"
                      placeholder="Votre mot de passe"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={handleDeleteAccount}
                      className="bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-3 px-6 rounded-2xl hover:from-red-700 hover:to-red-800 transition duration-300 transform hover:scale-105 shadow-lg"
                    >
                      ⚠️ Confirmer la suppression définitive
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteConfirm(false);
                        setDeletePassword('');
                      }}
                      className="bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold py-3 px-6 rounded-2xl hover:from-gray-600 hover:to-gray-700 transition duration-300 transform hover:scale-105 shadow-lg"
                    >
                      ↩️ Annuler
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;