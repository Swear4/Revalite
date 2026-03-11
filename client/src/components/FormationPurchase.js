import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import API_URL from '../config/api';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const FormationPurchase = ({ formation, user }) => {
  const [loading, setLoading] = useState(false);
  
  const handlePurchase = async () => {
  if (!user) {
    alert('Veuillez vous connecter pour acheter cette formation');
    return;
  }
  
  setLoading(true);
  
  try {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_URL}/api/payments/create-formation-checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        formationId: formation._id,
        userId: user._id
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      
      const stripe = await stripePromise;
      const { error } = await stripe.redirectToCheckout({ 
        sessionId: data.sessionId 
      });
      
      if (error) {
        console.error('Erreur Stripe:', error);
        alert(`Erreur Stripe: ${error.message}`);
      }
    } else {
      const errorData = await response.json();
      console.error('Erreur serveur:', errorData);
      throw new Error(errorData.message || 'Erreur serveur');
    }
  } catch (error) {
    console.error('Erreur globale:', error);
    alert(`Erreur lors de l'achat: ${error.message}`);
  } finally {
    setLoading(false);
  }
};
  
  return (
    <button
      onClick={handlePurchase}
      disabled={loading}
      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
          Traitement...
        </div>
      ) : (
        `Acheter cette formation - ${formation.price}€`
      )}
    </button>
  );
};

export default FormationPurchase;