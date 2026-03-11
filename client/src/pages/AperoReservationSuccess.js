import React, { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const AperoReservationSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [loading, setLoading] = useState(true);
  const [reservation, setReservation] = useState(null);
  const [error, setError] = useState('');

  const verifyPayment = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/payments/verify-session/${sessionId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setReservation(data);
      } else {
        setError('Impossible de vérifier votre réservation');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors de la vérification');
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (sessionId) {
      verifyPayment();
    } else {
      setError('Session invalide');
      setLoading(false);
    }
  }, [sessionId, verifyPayment]); 

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-xl">Vérification de votre réservation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-400 via-pink-400 to-purple-500 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center text-white px-6">
          <div className="text-6xl mb-6">😕</div>
          <h1 className="text-3xl font-bold mb-4">Oups !</h1>
          <p className="text-xl mb-8">{error}</p>
          <Link 
            to="/contact" 
            className="bg-white text-purple-600 font-bold py-3 px-8 rounded-2xl hover:bg-gray-100 transition duration-300"
          >
            Contacter le support
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-400 to-purple-500">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="max-w-2xl mx-auto">
          {/* Animation de succès */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className="text-8xl mb-4 animate-bounce">🎉</div>
              <div className="absolute -top-2 -right-2 text-4xl animate-pulse">✨</div>
              <div className="absolute -bottom-2 -left-2 text-4xl animate-pulse">🥂</div>
            </div>
          </div>

          {/* Message de succès */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center mb-8">
            <div className="text-5xl mb-6">🎊</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Réservation confirmée !
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Félicitations ! Votre place est réservée pour l'apéro visionnaire.
            </p>

            {reservation && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-8">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-center">
                  <span className="text-xl mr-2">📋</span>
                  Détails de votre réservation
                </h3>
                <div className="space-y-3 text-left max-w-md mx-auto">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nom :</span>
                    <span className="font-semibold">{reservation.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email :</span>
                    <span className="font-semibold">{reservation.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Téléphone :</span>
                    <span className="font-semibold">{reservation.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Montant payé :</span>
                    <span className="font-semibold text-green-600">{reservation.amount / 100}€</span>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center justify-center">
                <span className="text-xl mr-2">📧</span>
                Et maintenant ?
              </h3>
              <div className="space-y-2 text-gray-700">
                <p>✅ Un email de confirmation vous a été envoyé</p>
                <p>✅ Vous recevrez un rappel la veille de l'événement</p>
                <p>✅ L'adresse exacte sera communiquée par email</p>
                <p>✅ En cas de questions, contactez-nous</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
                <h3 className="font-bold text-gray-800 mb-3 flex items-center justify-center">
                  <span className="text-xl mr-2">🎯</span>
                  Préparez-vous pour une soirée magique !
                </h3>
                <p className="text-gray-700 mb-4">
                  Venez avec votre bonne humeur et votre curiosité. On va passer un moment génial ensemble ! 
                </p>
                <div className="flex flex-wrap justify-center gap-2 text-sm">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">🤝 Networking</span>
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">🧠 Inspiration</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">✨ Bien-être</span>
                  <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full">🥂 Convivialité</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/dashboard"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition duration-300 text-center"
            >
              📊 Voir mes réservations
            </Link>
            <Link 
              to="/contact"
              className="bg-white text-purple-600 font-bold py-3 px-8 rounded-2xl hover:bg-gray-100 transition duration-300 border-2 border-white text-center"
            >
              🗓️ Voir les prochains apéros
            </Link>
          </div>

          {/* Message final */}
          <div className="text-center mt-8 text-white">
            <p className="text-sm opacity-80">
              Des questions ? Écrivez-nous à hello@revalite.com 💌
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AperoReservationSuccess;