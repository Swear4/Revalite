import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import API_URL from '../config/api';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const PremiumCheckout = ({ plan, planName, price, description, popular, user }) => {
  const [loading, setLoading] = useState(false);

  const plans = {
    silver_monthly: { 
      name: 'Mensuel', 
      price: '9,99€', 
      period: '/mois',
      trial: '7 jours gratuits',
      description: 'Parfait pour commencer'
    },
    silver_yearly: { 
      name: 'Annuel', 
      price: '89,99€', 
      period: '/an',
      trial: '14 jours gratuits',
      description: 'Économisez 25% !',
      popular: true
    },
    gold_lifetime: { 
      name: 'Gold Lifetime', 
      price: '200€', 
      period: ' (une fois)',
      trial: 'Accès à vie',
      description: 'Nutrition premium à vie'
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      alert('Veuillez vous connecter pour continuer');
      return;
    }

    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
       const response = await fetch(`${API_URL}/api/payments/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          plan: plan,
          userId: user._id
        })
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la création de la session');
      }

      const { sessionId } = await response.json();
      const stripe = await stripePromise;
      
      const { error } = await stripe.redirectToCheckout({ sessionId });

      if (error) {
        console.error('Erreur Stripe:', error);
        alert('Erreur lors du paiement. Veuillez réessayer.');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du paiement. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const planInfo = plans[plan] || { name: planName, price, description, trial: '' };

  return (
    <div className={`bg-white rounded-2xl shadow-xl p-8 text-center relative ${popular ? 'ring-4 ring-pink-400' : ''}`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold">
            ⭐ PLUS POPULAIRE
          </span>
        </div>
      )}
      
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{planInfo.name}</h3>
        <div className="text-4xl font-bold text-pink-600 mb-1">{planInfo.price}</div>
        <div className="text-gray-500">{planInfo.period}</div>
        <div className="text-green-600 font-semibold mt-2">✨ {planInfo.trial}</div>
        <p className="text-gray-600 mt-2">{planInfo.description}</p>
      </div>

      <div className="space-y-3 mb-8">
        <div className="flex items-center justify-center">
          <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-gray-700">
            {plan === 'gold_lifetime' ? 'Toutes les vidéos nutrition' : 'Vidéos manifestation premium'}
          </span>
        </div>
        
        <div className="flex items-center justify-center">
          <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-gray-700">Support prioritaire</span>
        </div>
        
        <div className="flex items-center justify-center">
          <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-gray-700">Annulation à tout moment</span>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        disabled={loading}
        className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
          popular 
            ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700' 
            : 'bg-gray-800 text-white hover:bg-gray-900'
        }`}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
            Traitement...
          </div>
        ) : (
          plan === 'gold_lifetime' ? 'Acheter maintenant' : `Commencer l'essai gratuit`
        )}
      </button>
      
      <p className="text-xs text-gray-500 mt-4">
        {plan === 'gold_lifetime' ? 'Paiement unique • Accès à vie' : 'Aucun engagement • Annulation facile'} • Paiement sécurisé
      </p>
    </div>
  );
};

export default PremiumCheckout;