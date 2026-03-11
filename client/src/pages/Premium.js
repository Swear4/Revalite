import React, { useState, useEffect, useContext } from 'react';
import VideoCard from '../components/VideoCard';
import PremiumPlans from '../components/PremiumPlans';
import { AuthContext } from '../context/AuthContext';
import API_URL from '../config/api';

const Premium = () => {
  const [premiumVideos, setPremiumVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isPremiumUser, user } = useContext(AuthContext);
  
  useEffect(() => {
    const fetchPremiumVideos = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        // Requête API avec paramètre de filtre pour les vidéos premium
        const response = await fetch(`${API_URL}/api/videos?type=premium_monthly&formation_id=null`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setPremiumVideos(data);
          setError(null);
        } else {
          throw new Error('Échec de récupération des vidéos premium');
        }
      } catch (err) {
        console.error('Erreur lors du chargement des vidéos premium:', err);
        setError('Impossible de charger les vidéos premium.');
        setPremiumVideos([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPremiumVideos();
  }, [isPremiumUser]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {isPremiumUser ? (
        // Contenu pour les utilisateurs premium - Style harmonisé
        <section className="pt-20 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
              <div className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-6xl mb-4">🌟</div>
                <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                  Bienvenue dans votre expérience Premium !
                </h1>
                <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                  Merci d'être membre premium. Vous avez maintenant accès à tout notre contenu exclusif.
                </p>
                
                <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                  <p className="text-base md:text-lg leading-relaxed">
                    Profitez pleinement de vos <strong>vidéos exclusives</strong>, <strong>formations complètes</strong> et de votre accès prioritaire. 
                    Votre voyage vers le bien-être n'a jamais été aussi <em>personnalisé</em> ! ✨
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Contenu pour les utilisateurs non-premium - Style harmonisé */}
          <section className="pt-20 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
                <div className="p-6 md:p-8 text-center">
                  <div className="text-4xl md:text-6xl mb-4">⭐</div>
                  <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                    Choisissez votre formule Premium
                  </h1>
                  <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                    Accédez aux contenus exclusifs de Céline et transformez votre bien-être !
                  </p>
                  
                  <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                    <p className="text-base md:text-lg leading-relaxed">
                      Découvrez nos <strong>formules Premium</strong> pensées pour vous accompagner dans votre transformation. 
                      Plus qu'un abonnement, c'est un <em>partenariat bien-être</em> ! 🚀
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Nouveau système de plans avec composant PremiumPlans */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Formules</h2>
                <p className="text-xl text-gray-600">
                  Trouvez la formule qui vous correspond
                </p>
              </div>
              
              <PremiumPlans user={user} />
            </div>
          </div>

          {/* Comparatif des accès */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Que contient chaque formule ?
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="pb-4 text-gray-600">Fonctionnalités</th>
                    <th className="pb-4 text-center text-gray-600">Gratuit</th>
                    <th className="pb-4 text-center text-pink-600 font-semibold">Premium Argent</th>
                    <th className="pb-4 text-center text-yellow-600 font-semibold">Premium Gold</th>
                  </tr>
                </thead>
                <tbody className="space-y-4">
                  <tr className="border-b">
                    <td className="py-4">Vidéos nutrition de base</td>
                    <td className="py-4 text-center">✅</td>
                    <td className="py-4 text-center">✅</td>
                    <td className="py-4 text-center">✅</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4">Vidéos manifestation complètes</td>
                    <td className="py-4 text-center">❌</td>
                    <td className="py-4 text-center">✅</td>
                    <td className="py-4 text-center">✅</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4">Toutes les vidéos nutrition premium</td>
                    <td className="py-4 text-center">❌</td>
                    <td className="py-4 text-center">❌</td>
                    <td className="py-4 text-center">✅</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4">Formations spéciales</td>
                    <td className="py-4 text-center">💰 Achat séparé</td>
                    <td className="py-4 text-center">💰 Achat séparé</td>
                    <td className="py-4 text-center">💰 Achat séparé</td>
                  </tr>
                  <tr>
                    <td className="py-4">Support prioritaire</td>
                    <td className="py-4 text-center">❌</td>
                    <td className="py-4 text-center">✅</td>
                    <td className="py-4 text-center">✅</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Section vidéos premium (pour tous) */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {isPremiumUser ? "Vos vidéos Premium" : "Aperçu des vidéos Premium"}
        </h2>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement des vidéos...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-red-50 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        ) : premiumVideos.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">Aucune vidéo premium disponible pour le moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {premiumVideos.map((video) => (
              <VideoCard key={video._id} video={video} />
            ))}
          </div>
        )}
      </section>

      {!isPremiumUser && (
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Questions fréquemment posées
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="mt-6 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900">
                Qu'est-ce qui est inclus dans le forfait premium ?
              </h3>
              <p className="mt-2 text-gray-600">
                L'abonnement premium vous donne accès à toutes nos vidéos premium, nos formations complètes et une expérience sans publicité.
              </p>
            </div>
            <div className="mt-6 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900">
                Puis-je annuler mon abonnement ?
              </h3>
              <p className="mt-2 text-gray-600">
                Oui, vous pouvez annuler votre abonnement à tout moment. Si vous annulez, vous aurez toujours accès jusqu'à la fin de votre période de facturation.
              </p>
            </div>
            <div className="mt-6 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900">
                Y a-t-il un essai gratuit ?
              </h3>
              <p className="text-gray-600">
                Oui, nous offrons un essai gratuit de 7 jours pour les nouveaux utilisateurs. Vous pouvez annuler à tout moment pendant la période d'essai.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Premium;