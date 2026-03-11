import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import API_URL from '../config/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactReason: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          contactReason: 'general'
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactReasons = [
    { value: 'general', label: 'Question générale', emoji: '🤔', color: 'from-blue-400 to-blue-500' },
    { value: 'coaching', label: 'Coaching nutrition', emoji: '🥗', color: 'from-green-400 to-green-500' },
    { value: 'manifestation', label: 'Manifestation', emoji: '✨', color: 'from-purple-400 to-purple-500' },
    { value: 'apero', label: 'Apéros visionnaires', emoji: '🥂', color: 'from-pink-400 to-pink-500' },
    { value: 'formation', label: 'Formations', emoji: '📚', color: 'from-indigo-400 to-indigo-500' },
    { value: 'premium', label: 'Premium', emoji: '⭐', color: 'from-yellow-400 to-orange-500' },
    { value: 'partnership', label: 'Partenariat', emoji: '🤝', color: 'from-teal-400 to-teal-500' },
    { value: 'other', label: 'Autre', emoji: '💌', color: 'from-rose-400 to-rose-500' }
  ];

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Person",
      "name": "Céline",
      "jobTitle": "Coach Nutrition & Manifestation",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pornic",
        "postalCode": "44210",
        "addressCountry": "FR"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      <SEOHead
        title="Contact Céline | Coach Nutrition Manifestation Pornic - Prise de RDV"
        description="💬 Contactez Céline, coach nutrition & manifestation à Pornic. Consultation, coaching personnalisé, apéros visionnaires. Réponse rapide garantie !"
        keywords="contact nutritionniste pornic, rdv coaching nutrition, consultation manifestation pornic, coach bien-être contact"
        canonicalUrl="https://votre-site.com/contact"
        schema={contactSchema}
      />
      
      {/* Hero Section - Style harmonisé avec Manifestation */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white rounded-3xl shadow-xl overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">💌</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Parlons de votre bien-être !
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Une question ? Une envie de partager ? Je suis là pour vous écouter ! 💜
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Que ce soit pour un <strong>conseil nutrition</strong>, une question sur la <strong>manifestation</strong>, 
                  ou simplement pour partager votre <em>parcours bien-être</em>, j'ai hâte de vous lire ! ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        
        {/* Messages de statut - Style harmonisé */}
        {submitStatus === 'success' && (
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-8 mb-8 border border-green-200">
            <div className="flex items-center">
              <div className="text-green-400 text-4xl mr-6">✅</div>
              <div>
                <h3 className="text-xl font-bold text-green-800 mb-3">Message envoyé avec succès !</h3>
                <p className="text-green-700 text-lg">
                  Merci pour votre message ! Je vous réponds dès que possible. 
                  En attendant, n'hésitez pas à explorer mes contenus ! 💚
                </p>
              </div>
            </div>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="bg-gradient-to-br from-red-50 to-pink-100 rounded-3xl shadow-xl p-8 mb-8 border border-red-200">
            <div className="flex items-center">
              <div className="text-red-400 text-4xl mr-6">⚠️</div>
              <div>
                <h3 className="text-xl font-bold text-red-800 mb-3">Erreur d'envoi</h3>
                <p className="text-red-700 text-lg">
                  Une erreur s'est produite. Veuillez réessayer dans quelques instants.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formulaire principal - Design sophistiqué */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl overflow-hidden mb-12">
          <div className="p-8 md:p-12">
            <div className="text-center mb-12">
              <div className="text-5xl mb-6">📝</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Écrivez-moi !</h2>
              <p className="text-xl text-gray-600">Partagez-moi ce qui vous amène ici</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              
              {/* Type de demande - Design amélioré */}
              <div>
                <label className="block text-xl font-bold text-gray-700 mb-6 text-center">
                  🎯 Vous me contactez pour :
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {contactReasons.map((reason) => (
                    <label key={reason.value} className="cursor-pointer group">
                      <input
                        type="radio"
                        name="contactReason"
                        value={reason.value}
                        checked={formData.contactReason === reason.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className={`relative p-6 rounded-2xl text-center font-semibold transition-all duration-300 border-2 transform group-hover:scale-105 ${
                        formData.contactReason === reason.value
                          ? `bg-gradient-to-r ${reason.color} text-white border-transparent shadow-xl scale-105`
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 shadow-lg'
                      }`}>
                        <div className="text-3xl mb-3">{reason.emoji}</div>
                        <div className="text-sm font-bold">{reason.label}</div>
                        {formData.contactReason === reason.value && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Informations personnelles - Design élégant */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <label className="block text-lg font-bold text-gray-700 mb-3">
                    👤 Votre prénom *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-lg shadow-sm"
                    placeholder="Comment vous appelez-vous ?"
                  />
                </div>

                <div className="relative">
                  <label className="block text-lg font-bold text-gray-700 mb-3">
                    📧 Votre email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-lg shadow-sm"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-lg font-bold text-gray-700 mb-3">
                  📱 Téléphone (optionnel)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-lg shadow-sm"
                  placeholder="06 12 34 56 78"
                />
              </div>

              <div className="relative">
                <label className="block text-lg font-bold text-gray-700 mb-3">
                  💭 Sujet de votre message
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white text-lg shadow-sm"
                  placeholder="En quelques mots..."
                />
              </div>

              <div className="relative">
                <label className="block text-lg font-bold text-gray-700 mb-3">
                  💌 Votre message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition duration-300 bg-white resize-none text-lg shadow-sm"
                  placeholder="Racontez-moi ce qui vous amène, vos questions, vos défis... Je suis là pour vous écouter ! ✨"
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white font-bold py-6 px-12 rounded-2xl text-xl transition duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mr-3"></div>
                      <span>Envoi en cours...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <span className="mr-3 text-2xl">📤</span>
                      <span>Envoyer mon message</span>
                      <span className="ml-3 text-2xl">✨</span>
                    </div>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Section d'information - Design moderne */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-8 border border-blue-100">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🌟</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Basée à Pornic</h2>
              <p className="text-xl text-gray-600">Loire-Atlantique (44)</p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
                <div className="text-3xl mb-3">🥂</div>
                <h3 className="text-lg font-bold mb-2">Apéros Visionnaires</h3>
                <p className="text-sm opacity-90">Tous les vendredis soir</p>
                <p className="text-sm opacity-90">Rencontres conviviales bien-être</p>
              </div>

              <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
                <div className="text-3xl mb-3">💻</div>
                <h3 className="text-lg font-bold mb-2">Coaching à Distance</h3>
                <p className="text-sm opacity-90">Visioconférences partout en France</p>
                <p className="text-sm opacity-90">Suivi personnalisé en ligne</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-3xl shadow-xl p-8 border border-yellow-100">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">❓</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Questions fréquentes</h2>
              <p className="text-gray-600">Peut-être que votre réponse s'y trouve déjà !</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300">
                <h4 className="font-bold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">🥗</span>
                  Comment démarrer un coaching nutrition ?
                </h4>
                <p className="text-gray-600 text-sm">
                  Contactez-moi via ce formulaire ! Nous définirons ensemble vos objectifs et la formule qui vous correspond.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300">
                <h4 className="font-bold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">💳</span>
                  Comment fonctionne le premium ?
                </h4>
                <p className="text-gray-600 text-sm">
                  Plusieurs formules disponibles ! Silver pour la manifestation, Gold pour la nutrition complète.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition duration-300">
                <h4 className="font-bold text-orange-800 mb-2 flex items-center">
                  <span className="mr-2">🥂</span>
                  Les apéros visionnaires, c'est quoi ?
                </h4>
                <p className="text-gray-600 text-sm">
                  Tous les vendredis soir à Pornic ! Un moment convivial alliant bien-être et rencontres bienveillantes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section CTA vers les contenus gratuits - Design attrayant */}
        <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-3xl shadow-xl p-8 md:p-12 border border-violet-100">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🎁</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">En attendant ma réponse...</h2>
            <p className="text-xl text-gray-600">Explorez mes contenus gratuits !</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link 
              to="/nutrition"
              className="group bg-gradient-to-br from-pink-400 to-red-500 text-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-105"
            >
              <div className="text-4xl mb-4 group-hover:animate-bounce">🥗</div>
              <h3 className="text-xl font-bold mb-2">Vidéos nutrition</h3>
              <p className="opacity-90">Mes conseils pour bien manger avec plaisir</p>
            </Link>
            
            <Link 
              to="/manifestation"
              className="group bg-gradient-to-br from-purple-400 to-indigo-500 text-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-105"
            >
              <div className="text-4xl mb-4 group-hover:animate-bounce">✨</div>
              <h3 className="text-xl font-bold mb-2">Articles manifestation</h3>
              <p className="opacity-90">Transformez vos rêves en réalité</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Citation finale - Style harmonisé */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">💕</div>
          <blockquote className="text-2xl md:text-3xl font-bold italic mb-6">
            "Chaque message que vous m'envoyez est une graine de bien-être qui va germer !"
          </blockquote>
          <p className="text-lg opacity-90 mb-8">- Céline, votre coach nutrition-bonheur</p>
          
          <div className="bg-white/20 rounded-3xl p-6">
            <p className="text-xl font-semibold">
              "Ici, on transforme les questions en solutions, et les doutes en confiance ! 🌱"
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;