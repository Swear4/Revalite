import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import RevenueDashboard from '../components/RevenueDashboard';
import API_URL from '../config/api';

export default function Admin() {
  const { user, isAuthenticated } = useContext(AuthContext);
  const [videos, setVideos] = useState([]);
  const [aperos, setAperos] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadMode, setUploadMode] = useState('youtube');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('videos');
  
  const [newVideo, setNewVideo] = useState({
    title: '',
    description: '',
    url: '',
    category: 'nutrition',
    type: 'free',
    tags: ''
  });

  const [newApero, setNewApero] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    address: '',
    maxParticipants: 12,
    price: 25,
    theme: '',
    imageUrl: ''
  });
  
  const [videoFile, setVideoFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [editingApero, setEditingApero] = useState(null);
  const [editAperoData, setEditAperoData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    address: '',
    maxParticipants: 12,
    price: 25,
    theme: '',
    imageUrl: ''
  });

  useEffect(() => {
    if (isAuthenticated && user && (user.role === 'admin' || user.role === 'super_admin')) {
      if (activeTab === 'videos') {
        fetchVideos();
      } else if (activeTab === 'aperos') {
        fetchAperos();
        fetchReservations();
      }
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, user, activeTab]);

  const fetchVideos = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/videos`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setVideos(data);
      }
    } catch (err) {
      setError('Erreur lors du chargement des vidéos');
    } finally {
      setLoading(false);
    }
  };

  const fetchAperos = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/aperos/admin/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        // Combine upcomingAperos et pastAperos
        const allAperos = [
          ...(data.upcomingAperos || []),
          ...(data.pastAperos || [])
        ];
        setAperos(allAperos);
      } else {
        console.error('Erreur admin aperos:', response.status);
        setError('Erreur lors du chargement des apéros');
      }
    } catch (err) {
      console.error('Erreur fetchAperos:', err);
      setError('Erreur lors du chargement des apéros');
    }
  };

  const fetchReservations = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/aperos/admin/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        const allReservations = data.upcomingAperos.flatMap(apero => 
          apero.reservations.map(res => ({ ...res, aperoTitle: apero.title, aperoDate: apero.date }))
        );
        setReservations(allReservations);
      }
    } catch (err) {
      setError('Erreur lors du chargement des réservations');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewVideo({ ...newVideo, [name]: value });
  };

  const handleAperoInputChange = (e) => {
    const { name, value } = e.target;
    setNewApero({ ...newApero, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('video/')) {
        setError('Veuillez sélectionner un fichier vidéo valide');
        return;
      }
      
      if (file.size > 500 * 1024 * 1024) {
        setError('Le fichier vidéo ne doit pas dépasser 500MB');
        return;
      }
      
      setVideoFile(file);
      setError('');
    }
  };

  const handleAperoSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/aperos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newApero)
      });

      if (response.ok) {
        setMessage('✅ Apéro créé avec succès !');
        setNewApero({
          title: '',
          description: '',
          date: '',
          location: '',
          address: '',
          maxParticipants: 12,
          price: 25,
          theme: '',
          imageUrl: ''
        });
        fetchAperos();
        setTimeout(() => setMessage(''), 5000);
      } else {
        const errorData = await response.json();
        setError(`Erreur : ${errorData.message}`);
      }
    } catch (err) {
      setError('Erreur lors de la création de l\'apéro');
    }
  };

  const handleDeleteApero = async (aperoId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet apéro ?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/aperos/${aperoId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setMessage('✅ Apéro supprimé avec succès !');
        fetchAperos();
        setTimeout(() => setMessage(''), 3000);
      } else {
        const errorData = await response.json();
        setError(`Erreur : ${errorData.message}`);
      }
    } catch (err) {
      setError('Erreur lors de la suppression');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (uploadMode === 'upload') {
      await handleVideoUpload();
    } else {
      await handleYouTubeSubmit();
    }
  };

  const handleVideoUpload = async () => {
    if (!videoFile) {
      setError('Veuillez sélectionner un fichier vidéo');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      
      formData.append('video', videoFile);
      formData.append('title', newVideo.title);
      formData.append('description', newVideo.description);
      formData.append('category', newVideo.category);
      formData.append('type', newVideo.type);
      formData.append('tags', newVideo.tags);

      const xhr = new XMLHttpRequest();
      
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          setUploadProgress(percentComplete);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 201) {
          const result = JSON.parse(xhr.responseText);
          setVideos([result.video, ...videos]);
          resetForm();
          setMessage('✅ Vidéo uploadée avec succès !');
          setTimeout(() => setMessage(''), 5000);
        } else {
          const error = JSON.parse(xhr.responseText);
          setError(`Erreur : ${error.message}`);
        }
        setUploading(false);
        setUploadProgress(0);
      });

      xhr.addEventListener('error', () => {
        setError('Erreur lors de l\'upload de la vidéo');
        setUploading(false);
        setUploadProgress(0);
      });

      xhr.open('POST', `${API_URL}/api/videos/upload`);
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.send(formData);

    } catch (err) {
      setError('Erreur lors de l\'upload de la vidéo');
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleYouTubeSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      
      let thumbnailUrl = '';
      if (newVideo.url) {
        const youtubeId = extractYouTubeId(newVideo.url);
        if (youtubeId) {
          thumbnailUrl = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
        }
      }

      const videoData = {
        ...newVideo,
        sourceType: 'youtube',
        thumbnailUrl,
        tags: newVideo.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
        premium: newVideo.type !== 'free'
      };

      const response = await fetch(`${API_URL}/api/videos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(videoData)
      });

      if (response.ok) {
        const savedVideo = await response.json();
        setVideos([savedVideo, ...videos]);
        resetForm();
        setMessage('✅ Vidéo YouTube ajoutée avec succès !');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const errorData = await response.json();
        setError(`Erreur : ${errorData.message}`);
      }
    } catch (err) {
      setError('Erreur lors de l\'ajout de la vidéo');
    }
  };

  const extractYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const resetForm = () => {
    setNewVideo({
      title: '',
      description: '',
      url: '',
      category: 'nutrition',
      type: 'free',
      tags: ''
    });
    setVideoFile(null);
    if (document.getElementById('video-file')) {
      document.getElementById('video-file').value = '';
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!window.confirm('Êtes-vous sûre de vouloir supprimer cette vidéo ?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/videos/${videoId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setVideos(videos.filter(video => video._id !== videoId));
        setMessage('✅ Vidéo supprimée avec succès !');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setError('Erreur lors de la suppression');
      }
    } catch (err) {
      setError('Erreur lors de la suppression');
    }
  };

  const handleEditApero = (apero) => {
    setEditingApero(apero._id);
    setEditAperoData({
      title: apero.title,
      description: apero.description,
      date: new Date(apero.date).toISOString().slice(0, 16), // Format pour datetime-local
      location: apero.location,
      address: apero.address,
      maxParticipants: apero.maxParticipants,
      price: apero.price,
      theme: apero.theme,
      imageUrl: apero.imageUrl
    });
  };

  const handleCancelEdit = () => {
    setEditingApero(null);
    setEditAperoData({
      title: '',
      description: '',
      date: '',
      location: '',
      address: '',
      maxParticipants: 12,
      price: 25,
      theme: '',
      imageUrl: ''
    });
  };

  const handleEditAperoInputChange = (e) => {
    const { name, value } = e.target;
    setEditAperoData({ ...editAperoData, [name]: value });
  };

  const handleUpdateApero = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/aperos/${editingApero}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editAperoData)
      });

      if (response.ok) {
        setMessage('✅ Apéro modifié avec succès !');
        setEditingApero(null);
        fetchAperos();
        setTimeout(() => setMessage(''), 3000);
      } else {
        const errorData = await response.json();
        setError(`Erreur : ${errorData.message}`);
      }
    } catch (err) {
      setError('Erreur lors de la modification de l\'apéro');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!isAuthenticated || !user || (user.role !== 'admin' && user.role !== 'super_admin')) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-xl">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4">⚙️</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Administration Rêv'alité
              </h1>
              <p className="text-base md:text-xl">
                Gestion des contenus et événements
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-3xl shadow-xl mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('videos')}
              className={`flex-1 py-4 px-6 text-center font-bold transition duration-300 ${
                activeTab === 'videos'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-tl-3xl'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              🎥 Vidéos
            </button>
            <button
              onClick={() => setActiveTab('aperos')}
              className={`flex-1 py-4 px-6 text-center font-bold transition duration-300 ${
                activeTab === 'aperos'
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              🥂 Apéros Visionnaires
            </button>
            <button
              onClick={() => setActiveTab('revenue')}
              className={`flex-1 py-4 px-6 text-center font-bold transition duration-300 ${
                activeTab === 'revenue'
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-tr-3xl'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              💰 Revenus
            </button>
          </div>

          {/* Messages */}
          {message && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl m-6">
              <p className="text-green-600 font-medium">{message}</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl m-6">
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          )}

          {/* Contenu des onglets */}
          <div className="p-8">
            {activeTab === 'videos' && (
              <div>
                {/* Création de vidéo */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-8 mb-8 border border-blue-100">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      ➕ Ajouter une nouvelle vidéo
                    </h2>
                    
                    {/* Toggle pour choisir le mode */}
                    <div className="flex justify-center mb-6">
                      <div className="bg-gray-100 rounded-2xl p-1 flex">
                        <button
                          onClick={() => setUploadMode('youtube')}
                          className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                            uploadMode === 'youtube'
                              ? 'bg-red-500 text-white shadow-lg transform scale-105'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          📺 YouTube
                        </button>
                        <button
                          onClick={() => setUploadMode('upload')}
                          className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                            uploadMode === 'upload'
                              ? 'bg-blue-500 text-white shadow-lg transform scale-105'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          📁 Upload MP4
                        </button>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Champs communs */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">
                          🎬 Titre de la vidéo *
                        </label>
                        <input
                          type="text"
                          name="title"
                          value={newVideo.title}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="Ex: Comment préparer un smoothie détox"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">
                          📂 Catégorie *
                        </label>
                        <select
                          name="category"
                          value={newVideo.category}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                        >
                          <option value="nutrition">🥗 Nutrition</option>
                          <option value="manifestation">✨ Manifestation</option>
                          <option value="general">📱 Général</option>
                        </select>
                      </div>
                    </div>

                    {/* URL YouTube ou Upload de fichier */}
                    {uploadMode === 'youtube' ? (
                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">
                          🔗 URL YouTube *
                        </label>
                        <input
                          type="url"
                          name="url"
                          value={newVideo.url}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="https://www.youtube.com/watch?v=..."
                          required
                        />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">
                          📁 Fichier vidéo MP4 *
                        </label>
                        <div className="relative">
                          <input
                            id="video-file"
                            type="file"
                            accept="video/*"
                            onChange={handleFileChange}
                            className="w-full px-4 py-4 border-2 border-dashed border-gray-300 rounded-2xl focus:border-purple-500 transition duration-300 text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                            required
                          />
                          {videoFile && (
                            <div className="mt-2 p-3 bg-green-50 rounded-xl">
                              <p className="text-sm text-green-700">
                                📹 <strong>{videoFile.name}</strong> ({formatFileSize(videoFile.size)})
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Description */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">
                        📝 Description *
                      </label>
                      <textarea
                        name="description"
                        value={newVideo.description}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                        placeholder="Décrivez le contenu de votre vidéo..."
                        required
                      />
                    </div>

                    {/* Type et Tags */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">
                          💎 Type d'accès *
                        </label>
                        <select
                          name="type"
                          value={newVideo.type}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                        >
                          <option value="free">🆓 Gratuit</option>
                          <option value="premium_monthly">⭐ Premium</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">
                          🏷️ Tags (séparés par des virgules)
                        </label>
                        <input
                          type="text"
                          name="tags"
                          value={newVideo.tags}
                          onChange={handleInputChange}
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="smoothie, détox, énergie"
                        />
                      </div>
                    </div>

                    {/* Barre de progression pour l'upload */}
                    {uploading && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Upload en cours...</span>
                          <span>{Math.round(uploadProgress)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {/* Bouton de soumission */}
                    <button
                      type="submit"
                      disabled={uploading}
                      className={`w-full py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform ${
                        uploading
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 hover:scale-105 shadow-xl hover:shadow-2xl'
                      } text-white`}
                    >
                      {uploading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                          <span>Upload en cours... {Math.round(uploadProgress)}%</span>
                        </div>
                      ) : (
                        <span>
                          {uploadMode === 'upload' ? '📁 Uploader la vidéo' : '📺 Ajouter la vidéo YouTube'}
                        </span>
                      )}
                    </button>
                  </form>
                </div>

                {/* Liste des vidéos */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                      📹 Mes vidéos ({videos.length})
                      <span className="ml-4 text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                        {videos.filter(v => v.sourceType === 'upload').length} uploadées
                      </span>
                    </h2>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Vidéo
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Type Source
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Catégorie
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Accès
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Vues
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {videos.map(video => (
                          <tr key={video._id} className="hover:bg-gray-50 transition-colors duration-200">
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <img 
                                  className="h-16 w-16 rounded-xl object-cover mr-4 shadow-md" 
                                  src={video.thumbnailUrl} 
                                  alt={video.title}
                                  onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/64x64/6366f1/ffffff?text=Video";
                                  }}
                                />
                                <div className="flex-1">
                                  <div className="font-bold text-gray-900 line-clamp-2 mb-1">
                                    {video.title}
                                  </div>
                                  <div className="text-sm text-gray-500 flex items-center">
                                    📅 {new Date(video.createdAt).toLocaleDateString('fr-FR')}
                                    {video.fileSize > 0 && (
                                      <span className="ml-3 text-blue-600">
                                        💾 {formatFileSize(video.fileSize)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {video.sourceType === 'upload' ? (
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-blue-100 text-blue-800">
                                  📁 Upload
                                </span>
                              ) : (
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-red-100 text-red-800">
                                  📺 YouTube
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                                video.category === 'nutrition' ? 'bg-green-100 text-green-800' :
                                video.category === 'manifestation' ? 'bg-purple-100 text-purple-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {video.category === 'nutrition' ? '🥗 Nutrition' :
                                 video.category === 'manifestation' ? '✨ Manifestation' :
                                 '📱 Général'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {video.premium || video.type === 'premium_monthly' ? (
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-yellow-100 text-yellow-800">
                                  ⭐ Premium
                                </span>
                              ) : (
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-green-100 text-green-800">
                                  🆓 Gratuit
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              👁️ {video.views || 0}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button
                                onClick={() => handleDeleteVideo(video._id)}
                                className="text-red-600 hover:text-red-900 hover:bg-red-50 px-4 py-2 rounded-xl transition-all duration-200 font-medium"
                              >
                                🗑️ Supprimer
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {videos.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <div className="text-6xl mb-4">🎬</div>
                      <p className="text-xl">Aucune vidéo</p>
                      <p className="text-sm">Ajoutez votre première vidéo ci-dessus !</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'aperos' && (
              <div className="space-y-12">
                {/* Création d'apéro */}
                <div className="bg-gradient-to-br from-orange-50 to-pink-100 rounded-3xl shadow-xl p-8 border border-orange-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <span className="text-3xl mr-3">🎉</span>
                    Créer un nouvel apéro
                  </h2>

                  <form onSubmit={handleAperoSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          🎯 Titre de l'apéro
                        </label>
                        <input
                          type="text"
                          name="title"
                          value={newApero.title}
                          onChange={handleAperoInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="Apéro Visionnaire Années 80"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          📅 Date et heure
                        </label>
                        <input
                          type="datetime-local"
                          name="date"
                          value={newApero.date}
                          onChange={handleAperoInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          📍 Lieu
                        </label>
                        <input
                          type="text"
                          name="location"
                          value={newApero.location}
                          onChange={handleAperoInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="La Villa Rétro, Pornic"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          🏠 Adresse complète
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={newApero.address}
                          onChange={handleAperoInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="12 Boulevard de la Plage, 44210 Pornic"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          💭 Description
                        </label>
                        <textarea
                          name="description"
                          value={newApero.description}
                          onChange={handleAperoInputChange}
                          required
                          rows="4"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 resize-none text-gray-900"
                          placeholder="Voyagez dans le temps avec nous ! Une soirée rétro où on manifeste nos rêves..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">
                            👥 Places max
                          </label>
                          <input
                            type="number"
                            name="maxParticipants"
                            value={newApero.maxParticipants}
                            onChange={handleAperoInputChange}
                            required
                            min="1"
                            max="50"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">
                            💰 Prix (€)
                          </label>
                          <input
                            type="number"
                            name="price"
                            value={newApero.price}
                            onChange={handleAperoInputChange}
                            required
                            min="0"
                            step="0.01"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          🎨 Thème
                        </label>
                        <input
                          type="text"
                          name="theme"
                          value={newApero.theme}
                          onChange={handleAperoInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="Années 80"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          🖼️ URL de l'image
                        </label>
                        <input
                          type="url"
                          name="imageUrl"
                          value={newApero.imageUrl}
                          onChange={handleAperoInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 text-gray-900"
                          placeholder="https://images.unsplash.com/photo-..."
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-4 px-8 rounded-2xl text-lg hover:from-orange-600 hover:to-pink-600 transition duration-300 transform hover:scale-105 shadow-lg"
                      >
                        🎉 Créer l'apéro
                      </button>
                    </div>
                  </form>
                </div>

                {/* Liste des apéros */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <span className="text-3xl mr-3">📅</span>
                    Apéros programmés ({aperos.length})
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {aperos.map((apero) => {
                      const isPast = new Date(apero.date) < new Date();
                      const reservationsCount = apero.reservedSpots || 0;
                      const isEditing = editingApero === apero._id;
                      
                      return (
                        <div key={apero._id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                          {isEditing ? (
                            // 🆕 MODE ÉDITION
                            <div className="p-6">
                              <form onSubmit={handleUpdateApero} className="space-y-4">
                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-1">
                                    🎯 Titre
                                  </label>
                                  <input
                                    type="text"
                                    name="title"
                                    value={editAperoData.title}
                                    onChange={handleEditAperoInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-1">
                                    📅 Date et heure
                                  </label>
                                  <input
                                    type="datetime-local"
                                    name="date"
                                    value={editAperoData.date}
                                    onChange={handleEditAperoInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-1">
                                    📍 Lieu
                                  </label>
                                  <input
                                    type="text"
                                    name="location"
                                    value={editAperoData.location}
                                    onChange={handleEditAperoInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-1">
                                    💰 Prix (€)
                                  </label>
                                  <input
                                    type="number"
                                    name="price"
                                    value={editAperoData.price}
                                    onChange={handleEditAperoInputChange}
                                    required
                                    min="0"
                                    step="0.01"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-1">
                                    🎨 Thème
                                  </label>
                                  <input
                                    type="text"
                                    name="theme"
                                    value={editAperoData.theme}
                                    onChange={handleEditAperoInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-1">
                                    🖼️ URL de l'image
                                  </label>
                                  <input
                                    type="url"
                                    name="imageUrl"
                                    value={editAperoData.imageUrl}
                                    onChange={handleEditAperoInputChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
                                  />
                                </div>

                                <div className="flex gap-2">
                                  <button
                                    type="submit"
                                    className="flex-1 bg-green-500 text-white py-2 px-3 rounded-lg text-sm hover:bg-green-600 transition duration-300"
                                  >
                                    ✅ Sauvegarder
                                  </button>
                                  <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="flex-1 bg-gray-500 text-white py-2 px-3 rounded-lg text-sm hover:bg-gray-600 transition duration-300"
                                  >
                                    ❌ Annuler
                                  </button>
                                </div>
                              </form>
                            </div>
                          ) : (
                            // MODE AFFICHAGE NORMAL
                            <>
                              <div className="relative">
                                <img
                                  src={apero.imageUrl}
                                  alt={apero.title}
                                  className="w-full h-40 object-cover"
                                  onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                                  }}
                                />
                                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                                  <span className="text-xs font-bold text-purple-600">{apero.theme}</span>
                                </div>
                                {isPast && (
                                  <div className="absolute top-2 right-2 bg-gray-500 text-white rounded-lg px-2 py-1">
                                    <span className="text-xs font-bold">PASSÉ</span>
                                  </div>
                                )}
                              </div>

                              <div className="p-4">
                                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{apero.title}</h3>
                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{apero.description}</p>

                                <div className="space-y-1 text-xs text-gray-500 mb-4">
                                  <p>📅 {new Date(apero.date).toLocaleDateString('fr-FR')} à {new Date(apero.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
                                  <p>📍 {apero.location}</p>
                                  <p>👥 {reservationsCount}/{apero.maxParticipants} participants</p>
                                  <p>💰 {apero.price}€</p>
                                </div>

                                <div className="flex gap-2">
                                  <a
                                    href={`/apero/${apero._id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-blue-500 text-white text-center py-2 px-3 rounded-lg text-sm hover:bg-blue-600 transition duration-300"
                                  >
                                    👁️ Voir
                                  </a>
                                  <button
                                    onClick={() => handleEditApero(apero)}
                                    className="bg-orange-500 text-white py-2 px-3 rounded-lg text-sm hover:bg-orange-600 transition duration-300"
                                    title="Modifier"
                                  >
                                    ✏️
                                  </button>
                                  <button
                                    onClick={() => handleDeleteApero(apero._id)}
                                    className="bg-red-500 text-white py-2 px-3 rounded-lg text-sm hover:bg-red-600 transition duration-300"
                                    title="Supprimer"
                                  >
                                    🗑️
                                  </button>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {aperos.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <div className="text-6xl mb-4">📅</div>
                      <p className="text-xl">Aucun apéro programmé</p>
                      <p className="text-sm">Créez votre premier apéro ci-dessus !</p>
                    </div>
                  )}
                </div>

                {/* Liste des réservations */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <span className="text-3xl mr-3">👥</span>
                    Réservations récentes ({reservations.length})
                  </h2>

                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Participant</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Apéro</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Date</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Montant</th>
                            <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Statut</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {reservations.slice(0, 10).map((reservation) => (
                            <tr key={reservation._id} className="hover:bg-gray-50">
                              <td className="px-4 py-3">
                                <div>
                                  <p className="font-semibold text-gray-900">{reservation.name}</p>
                                  <p className="text-sm text-gray-500">{reservation.email}</p>
                                  <p className="text-sm text-gray-500">{reservation.phone}</p>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-gray-900">{reservation.aperoTitle}</p>
                                <p className="text-sm text-gray-500">
                                  {new Date(reservation.aperoDate).toLocaleDateString('fr-FR')}
                                </p>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-500">
                                {new Date(reservation.createdAt).toLocaleDateString('fr-FR')}
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-semibold text-green-600">
                                  {(reservation.amount / 100).toFixed(2)}€
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  reservation.paymentStatus === 'succeeded' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {reservation.paymentStatus === 'succeeded' ? '✅ Confirmé' : '⏳ En attente'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {reservations.length === 0 && (
                      <div className="text-center py-12 text-gray-500">
                        <div className="text-6xl mb-4">👥</div>
                        <p className="text-xl">Aucune réservation</p>
                        <p className="text-sm">Les réservations apparaîtront ici</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'revenue' && (
              <RevenueDashboard />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}