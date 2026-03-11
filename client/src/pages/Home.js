import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import SEOHead from '../components/SEOHead'
import API_URL from '../config/api';
const Home = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const [featuredVideos, setFeaturedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    const fetchFeaturedContent = async () => {
      try {
        const token = localStorage.getItem('token');
        
        const response = await fetch(`${API_URL}/api/videos?limit=4`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setFeaturedVideos(data);
        }
      } catch (err) {
        console.error('Erreur lors du chargement:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFeaturedContent();
  }, [isAuthenticated]);

  const modalContent = {
    perte: {
      title: "Perte de poids sans frustration",
      emoji: "⚖️",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Retrouvez votre poids de forme en gardant le sourire !",
      content: `
        <div class="space-y-4">
          <p class="text-lg text-gray-700">Fini les régimes drastiques qui vous laissent frustrée et fatiguée ! Mon approche vous permet de perdre du poids naturellement, sans vous priver des plaisirs de la vie.</p>
          
          <div class="bg-green-50 rounded-xl p-4">
            <h4 class="font-bold text-green-800 mb-2">✨ Ma méthode unique :</h4>
            <ul class="space-y-2 text-green-700">
              <li>• Rééquilibrage alimentaire personnalisé</li>
              <li>• Smoothies détox délicieux</li>
              <li>• Gestion des émotions liées à l'alimentation</li>
              <li>• Suivi bienveillant et motivant</li>
            </ul>
          </div>

          <div class="bg-yellow-50 rounded-xl p-4">
            <h4 class="font-bold text-yellow-800 mb-2">🎯 Résultats typiques :</h4>
            <p class="text-yellow-700">Mes clientes perdent en moyenne 1-2kg par mois de façon durable, tout en retrouvant énergie et confiance en elles !</p>
          </div>
        </div>
      `,
      cta: "Commencer ma transformation"
    },
    prise: {
      title: "Prise de poids en douceur",
      emoji: "💪",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Prendre du poids sainement quand votre corps en a besoin",
      content: `
        <div class="space-y-4">
          <p class="text-lg text-gray-700">Parfois, le corps a besoin de reprendre des forces ! Je vous accompagne pour gagner du poids de manière saine et équilibrée.</p>
          
          <div class="bg-blue-50 rounded-xl p-4">
            <h4 class="font-bold text-blue-800 mb-2">🌱 Mon approche bienveillante :</h4>
            <ul class="space-y-2 text-blue-700">
              <li>• Augmentation progressive des apports caloriques</li>
              <li>• Focus sur les aliments nutritifs et dense</li>
              <li>• Smoothies enrichis en protéines naturelles</li>
              <li>• Travail sur l'acceptation et l'amour de soi</li>
            </ul>
          </div>

          <div class="bg-pink-50 rounded-xl p-4">
            <p class="text-pink-700 italic">"Avec Céline, j'ai retrouvé un poids qui me correspond, sans forcer. Son approche m'a réconciliée avec mon corps !" - Sarah, 28 ans</p>
          </div>
        </div>
      `,
      cta: "Retrouver mon équilibre"
    },
     sport: {
      title: "Nutrition sportive complète : Performance & Récupération",
      emoji: "🏃‍♀️",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Optimisez vos performances ET accélérez votre récupération",
      content: `
        <div class="space-y-6">
          <p class="text-lg text-gray-700">Que vous soyez runner sur la côte pornicaise ou adepte de fitness, découvrez ma méthode complète pour maximiser vos performances et récupérer comme un pro !</p>
          
          <div class="bg-orange-50 rounded-xl p-6">
            <h4 class="font-bold text-orange-800 mb-4 text-xl">🚀 PHASE 1 : Optimisation des Performances</h4>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-orange-700 mb-2">⚡ Avant l'effort :</h5>
                <ul class="space-y-1 text-orange-700 text-sm">
                  <li>• Glucides complexes 2-3h avant</li>
                  <li>• Hydratation optimale</li>
                  <li>• Éviter les fibres en excès</li>
                  <li>• Mon smoothie pré-workout secret</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-orange-700 mb-2">🔥 Pendant l'effort :</h5>
                <ul class="space-y-1 text-orange-700 text-sm">
                  <li>• Hydratation avec électrolytes naturels</li>
                  <li>• Glucides si effort > 1h</li>
                  <li>• Écouter son corps</li>
                  <li>• Ma boisson isotonique maison</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-purple-50 rounded-xl p-6">
            <h4 class="font-bold text-purple-800 mb-4 text-xl">🌿 PHASE 2 : Récupération Express</h4>
            
            <div class="bg-white rounded-lg p-4 mb-4">
              <h5 class="font-bold text-purple-700 mb-3">⚡ Mon smoothie magique post-effort :</h5>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p class="font-semibold text-purple-800 mb-2">🥤 Ingrédients :</p>
                  <ul class="space-y-1 text-purple-700 text-sm">
                    <li>• 1 banane (potassium)</li>
                    <li>• 1 cuillère de spiruline</li>
                    <li>• 2 cuillères d'aloe vera</li>
                    <li>• 200ml lait de coco</li>
                    <li>• Quelques glaçons</li>
                  </ul>
                </div>
                <div>
                  <p class="font-semibold text-purple-800 mb-2">✨ Bénéfices :</p>
                  <ul class="space-y-1 text-purple-700 text-sm">
                    <li>• Récupération en 30 minutes</li>
                    <li>• Anti-inflammatoire naturel</li>
                    <li>• Réparation cellulaire accélérée</li>
                    <li>• Délicieux et rafraîchissant !</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-purple-700 mb-2">🍓 Super-aliments récupération :</h5>
                <ul class="space-y-1 text-purple-700 text-sm">
                  <li>• Myrtilles (antioxydants)</li>
                  <li>• Curcuma (anti-inflammatoire)</li>
                  <li>• Graines de chia (oméga-3)</li>
                  <li>• Gingembre (circulation)</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-purple-700 mb-2">💧 Hydratation récupération :</h5>
                <ul class="space-y-1 text-purple-700 text-sm">
                  <li>• Eau de coco naturelle</li>
                  <li>• Thé vert (antioxydants)</li>
                  <li>• Eau citronnée</li>
                  <li>• Éviter l'alcool 24h</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-green-50 rounded-xl p-6">
            <h4 class="font-bold text-green-800 mb-4 text-xl">🎯 Mon Accompagnement Sportif Personnalisé</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="bg-white rounded-lg p-4 text-center">
                <div class="text-2xl mb-2">📊</div>
                <h5 class="font-bold text-green-700 mb-2">Analyse complète</h5>
                <p class="text-green-600 text-sm">Bilan de votre pratique sportive et objectifs</p>
              </div>
              <div class="bg-white rounded-lg p-4 text-center">
                <div class="text-2xl mb-2">📋</div>
                <h5 class="font-bold text-green-700 mb-2">Plan nutritionnel</h5>
                <p class="text-green-600 text-sm">Adapté à votre sport et vos entraînements</p>
              </div>
              <div class="bg-white rounded-lg p-4 text-center">
                <div class="text-2xl mb-2">🚀</div>
                <h5 class="font-bold text-green-700 mb-2">Suivi performance</h5>
                <p class="text-green-600 text-sm">Ajustements selon vos progrès</p>
              </div>
            </div>
          </div>
        </div>
      `,
      cta: "Booster mes performances"
    },
    apero: {
      title: "Apéros Visionnaires - Tous les vendredis soir !",
      emoji: "🥂",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Manifestez vos rêves autour d'un verre à Pornic",
      content: `
        <div class="space-y-6">
          <div class="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
            <h4 class="font-bold text-purple-800 mb-3 text-xl">✨ Tous les vendredis soir - 19h30</h4>
            <p class="text-purple-700 text-lg">Rejoignez-nous pour une soirée unique mêlant convivialité, visualisation et manifestation de vos rêves les plus fous !</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-yellow-50 rounded-xl p-4">
              <h5 class="font-bold text-yellow-800 mb-2">🍹 Au programme :</h5>
              <ul class="space-y-1 text-yellow-700">
                <li>• Apéro healthy (kombucha, smoothies...)</li>
                <li>• Séance de visualisation guidée</li>
                <li>• Création de vision boards</li>
                <li>• Partage d'expériences bienveillant</li>
              </ul>
            </div>
            
            <div class="bg-green-50 rounded-xl p-4">
              <h5 class="font-bold text-green-800 mb-2">📍 Infos pratiques :</h5>
              <ul class="space-y-1 text-green-700">
                <li>• Lieu : Pornic et région</li>
                <li>• Durée : 2h de pur bonheur</li>
                <li>• Prix : 25€ (apéro inclus)</li>
                <li>• Places limitées à 12 personnes</li>
              </ul>
            </div>
          </div>

          <div class="bg-pink-50 rounded-xl p-4 text-center">
            <p class="text-pink-700 italic text-lg">"Un moment magique où vos rêves deviennent plus concrets à chaque gorgée !" ✨</p>
          </div>

          <div class="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-4">
            <h5 class="font-bold text-orange-800 mb-2">🔥 Prochaines dates :</h5>
            <ul class="space-y-1 text-orange-700">
              <li>• Vendredi 15 décembre - "Manifester 2024"</li>
              <li>• Vendredi 22 décembre - "Vision Board de fin d'année"</li>
              <li>• Vendredi 5 janvier - "Intentions 2024"</li>
            </ul>
          </div>
        </div>
      `,
      cta: "Réserver ma place",
      ctaSpecial: true
    },
    meditation: {
      title: "Méditation et respiration",
      emoji: "🧘‍♀️",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Un mental au top pour un corps au top",
      content: `
        <div class="space-y-4">
          <p class="text-lg text-gray-700">Parce que le bien-être, c'est aussi dans la tête ! Découvrez mes techniques de méditation et respiration pour un mental serein.</p>
          
          <div class="bg-indigo-50 rounded-xl p-4">
            <h4 class="font-bold text-indigo-800 mb-2">🧠 Bienfaits pour votre mental :</h4>
            <ul class="space-y-2 text-indigo-700">
              <li>• Réduction du stress et de l'anxiété</li>
              <li>• Amélioration de la concentration</li>
              <li>• Gestion des émotions alimentaires</li>
              <li>• Sommeil plus réparateur</li>
            </ul>
          </div>

          <div class="bg-teal-50 rounded-xl p-4">
            <h4 class="font-bold text-teal-800 mb-2">🌊 Mes sessions spéciales :</h4>
            <ul class="space-y-2 text-teal-700">
              <li>• Méditation face à la mer à Pornic</li>
              <li>• Respiration consciente et cohérence cardiaque</li>
              <li>• Visualisation pour atteindre vos objectifs</li>
              <li>• Séances guidées personnalisées</li>
            </ul>
          </div>

          <div class="bg-purple-50 rounded-xl p-4">
            <p class="text-purple-700 italic">"Avec Céline, j'ai appris à calmer mon mental et mes fringales émotionnelles ont disparu !" - Marie, 34 ans</p>
          </div>
        </div>
      `,
      cta: "Apaiser mon mental"
    },
    marches: {
      title: "Marches bien-être sur la côte pornicaise",
      emoji: "🌊",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Rejoignez nos marches gratuites face à l'océan !",
      content: `
        <div class="space-y-6">
          <p class="text-lg text-gray-700">Tous les mardis matin, on se retrouve pour une marche ressourçante sur les magnifiques sentiers côtiers de Pornic. Air marin, exercice doux et bonne humeur garantis !</p>
          
          <div class="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6">
            <h4 class="font-bold text-blue-800 mb-4 text-xl">🗓️ Rendez-vous hebdomadaire</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-blue-700 mb-3">📍 Infos pratiques :</h5>
                <ul class="space-y-2 text-blue-700">
                  <li>• <strong>Quand :</strong> Tous les mardis matin</li>
                  <li>• <strong>Heure :</strong> 9h30 (1h30 de balade)</li>
                  <li>• <strong>Rdv :</strong> Parking du port de Pornic</li>
                  <li>• <strong>Prix :</strong> 100% GRATUIT ! 🎉</li>
                  <li>• <strong>Réservation :</strong> Pas besoin !</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-blue-700 mb-3">🌊 Notre parcours :</h5>
                <ul class="space-y-2 text-blue-700">
                  <li>• Sentier côtier jusqu'à la Birochère</li>
                  <li>• Découverte des criques cachées</li>
                  <li>• Pauses contemplation face à l'océan</li>
                  <li>• Retour par les petits chemins</li>
                  <li>• Accessible à tous niveaux !</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-green-50 rounded-xl p-6">
            <h4 class="font-bold text-green-800 mb-4 text-xl">🌿 Pourquoi c'est bon pour vous ?</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-green-700 mb-2">💚 Bienfaits physiques :</h5>
                <ul class="space-y-1 text-green-600 text-sm">
                  <li>• Exercice cardio doux et efficace</li>
                  <li>• Renforcement musculaire naturel</li>
                  <li>• Amélioration de l'équilibre</li>
                  <li>• Vitamine D grâce au soleil</li>
                  <li>• Air marin purifiant pour les poumons</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-green-700 mb-2">🧠 Bienfaits mentaux :</h5>
                <ul class="space-y-1 text-green-600 text-sm">
                  <li>• Réduction du stress et anxiété</li>
                  <li>• Méditation en mouvement</li>
                  <li>• Connexion avec la nature</li>
                  <li>• Moment de lâcher-prise</li>
                  <li>• Énergie positive du groupe</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-yellow-50 rounded-xl p-6">
            <h4 class="font-bold text-yellow-800 mb-4 text-xl">🤝 L'esprit de nos marches</h4>
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-yellow-700 mb-4">
                  <strong>Pas de performance, que du plaisir !</strong> On marche à notre rythme, on papote, on s'arrête pour admirer un coucher de soleil ou ramasser un joli coquillage.
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 class="font-bold text-yellow-800 mb-2">🌈 Ambiance conviviale :</h5>
                    <ul class="space-y-1 text-yellow-700 text-sm">
                      <li>• Groupe bienveillant et joyeux</li>
                      <li>• Partage d'expériences bien-être</li>
                      <li>• Conseils nutrition en chemin</li>
                      <li>• Nouvelles amitiés garanties !</li>
                    </ul>
                  </div>
                  <div>
                    <h5 class="font-bold text-yellow-800 mb-2">👟 Équipement :</h5>
                    <ul class="space-y-1 text-yellow-700 text-sm">
                      <li>• Baskets confortables</li>
                      <li>• Vêtements selon météo</li>
                      <li>• Petite bouteille d'eau</li>
                      <li>• Bonne humeur obligatoire ! 😄</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-orange-50 rounded-xl p-6">
            <h4 class="font-bold text-orange-800 mb-4 text-xl">☀️ Selon les saisons</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-orange-700 mb-2">🌸 Printemps/Été :</h5>
                <ul class="space-y-1 text-orange-600 text-sm">
                  <li>• Parcours plus longs (jusqu'à 2h)</li>
                  <li>• Pause pique-nique sur la plage</li>
                  <li>• Découverte de la flore locale</li>
                  <li>• Session étirements face à la mer</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-orange-700 mb-2">🍂 Automne/Hiver :</h5>
                <ul class="space-y-1 text-orange-600 text-sm">
                  <li>• Parcours adaptés (1h à 1h30)</li>
                  <li>• Observation des tempêtes (sécurisé !)</li>
                  <li>• Marche revigorante dans l'air frais</li>
                  <li>• Thé chaud à l'arrivée parfois ! ☕</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-pink-50 rounded-xl p-6 text-center">
            <h4 class="font-bold text-pink-800 mb-4 text-xl">💕 Témoignages de nos marcheurs</h4>
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-pink-700 italic">"Ces marches sont devenues mon rendez-vous bien-être de la semaine ! L'océan, les copines, les conseils de Céline... le cocktail parfait !"</p>
                <p class="text-pink-600 text-sm mt-2">- Sophie, 42 ans</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <p class="text-pink-700 italic">"Je ne faisais jamais de sport, maintenant je ne rate jamais un mardi ! Et en plus, j'ai perdu 3 kilos sans m'en rendre compte."</p>
                <p class="text-pink-600 text-sm mt-2">- Marie-Claire, 56 ans</p>
              </div>
            </div>
          </div>
        </div>
      `,
      cta: "Me rejoindre mardi prochain",
      ctaSpecial: true
    },

  };

  const openModal = (modalKey) => {
    setActiveModal(modalKey);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Céline - Coach Nutrition & Manifestation",
    "description": "Coach nutrition et manifestation à Pornic depuis 18 ans",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pornic",
      "postalCode": "44210",
      "addressCountry": "FR"
    },
    "areaServed": "Loire-Atlantique",
    "url": "https://votre-site.com",
    "sameAs": ["https://facebook.com/votre-page", "https://instagram.com/votre-compte"]
  };

  return (
   <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      <SEOHead
        title="Céline - Coach Nutrition & Manifestation Pornic | Bien-être depuis 18 ans"
        description="🌟 Coach nutrition & manifestation à Pornic depuis 18 ans. Smoothies, perte de poids, apéros visionnaires. Transformez votre vie avec bienveillance !"
        keywords="coach nutrition pornic, manifestation, smoothies, apéros visionnaires, bien-être pornic, perte poids, développement personnel loire-atlantique"
        ogImage="https://votre-site.com/images/celine-coach.jpg"
        canonicalUrl="https://votre-site.com"
        schema={homeSchema}
      />
      
      {/* Bandeau de bienvenue vert - style Premium */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4">🌟</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Coach Nutrition & Manifestation Pornic | Céline - Votre Bien-être depuis 18 ans
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Et si bien manger rimait avec <em>sourire</em> ? 😊
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Salut, moi c'est <strong>Céline</strong>, votre complice nutrition-bonheur depuis <strong>Pornic (44)</strong> ! 
                  Ici, on casse les codes du "régime contrainte" pour créer ensemble votre histoire du bien-être, 
                  celle qui vous ressemble <em>vraiment</em>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pourquoi ça marche */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-orange-50 to-peach-100 rounded-3xl shadow-xl p-8 mb-16 border border-orange-100">
            <div className="text-center mb-16">
              <div className="text-5xl mb-4">🧠</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Pourquoi bien manger ET bien penser changent tout ?
              </h2>
              <p className="text-xl text-gray-600 font-semibold">Les chiffres qui donnent envie 📊</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-3xl mb-3">💚</div>
                <div className="text-3xl font-bold text-green-600 mb-2">70%</div>
                <p className="text-gray-600 text-sm">des consommateurs veulent être en meilleure santé</p>
              </div>
              
              <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-3xl mb-3">❤️</div>
                <div className="text-3xl font-bold text-red-500 mb-2">-80%</div>
                <p className="text-gray-600 text-sm">de risque de maladies cardiaques avec une alimentation équilibrée</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-3xl mb-3">🍓</div>
                <div className="text-3xl font-bold text-purple-600 mb-2">-30%</div>
                <p className="text-gray-600 text-sm">de risque de maladies chroniques grâce aux fruits et légumes</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-3xl mb-3">😰</div>
                <div className="text-3xl font-bold text-orange-500 mb-2">60%</div>
                <p className="text-gray-600 text-sm">des Français associent alimentation saine à "charge mentale"</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">ET SI ON CHANGEAIT ÇA ? 🚀</h3>
              <p className="text-xl text-white font-semibold">
                Chez moi, on transforme tout ça en <em>plaisir</em> !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Corps + Mental */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-violet-50 to-lavender-100 rounded-3xl shadow-xl p-8 mb-16 border border-violet-100">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Les Fondements de Votre Épanouissement
              </h2>
              <p className="text-xl text-gray-600">
                Découvrez les piliers essentiels pour créer la vie que vous méritez
              </p>
            </div>

            {/* Grille des articles - 2 cartes principales */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Article 1 - Santé Physique */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-8 text-white">
                  <div className="flex items-center mb-4">
                    <div className="text-4xl mr-4">🧠</div>
                    <div>
                      <h3 className="text-2xl font-bold">Nutrition → Mental</h3>
                      <p className="text-pink-100">"Nourris ton cerveau, libère ton potentiel"</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">🏛️ Votre Corps, Votre Temple</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Découvrez comment chaque bouchée influence vos pensées, votre humeur et votre clarté mentale.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <h5 className="font-bold text-green-800 mb-2">🥗 L'Alimentation : Carburant de l'Excellence</h5>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Aliments non transformés pour une énergie stable</li>
                        <li>• Hydratation optimale selon votre profil</li>
                        <li>• Superaliments : épinards, myrtilles, avocat</li>
                        <li>• Règle des 80/20 pour l'équilibre</li>
                      </ul>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h5 className="font-bold text-blue-800 mb-2">💪 L'Exercice : Sculpteur de Votre Potentiel</h5>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Amélioration concentration et mémoire</li>
                        <li>• Réduction stress et anxiété</li>
                        <li>• Renforcement confiance en soi</li>
                        <li>• 15 min/jour pour commencer</li>
                      </ul>
                    </div>
                    
                    <div className="bg-purple-50 rounded-lg p-4">
                      <h5 className="font-bold text-purple-800 mb-2">😴 Le Sommeil : Réparateur de Votre Être</h5>
                      <ul className="text-sm text-purple-700 space-y-1">
                        <li>• Horaires réguliers même le week-end</li>
                        <li>• Environnement optimal : obscurité, fraîcheur</li>
                        <li>• Rituel de coucher apaisant</li>
                        <li>• Éviter les écrans 2h avant</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Link 
                      to="/nutrition"
                      className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-3 px-6 rounded-full hover:from-pink-600 hover:to-purple-600 transition duration-300"
                    >
                      Découvrir mes secrets nutrition
                    </Link>
                  </div>
                </div>
              </div>

              {/* Article 2 - Mental */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-8 text-white">
                  <div className="flex items-center mb-4">
                    <div className="text-4xl mr-4">☁️</div>
                    <div>
                      <h3 className="text-2xl font-bold">Mental → Nutrition</h3>
                      <p className="text-teal-100">"Pense juste, mange juste"</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">🔥 Votre Esprit, Votre Pouvoir</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Comment votre état mental guide naturellement vos choix alimentaires vers le meilleur.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-orange-50 rounded-lg p-4">
                      <h5 className="font-bold text-orange-800 mb-2">😌 Gestion du Stress : Maîtrise de Votre Réactivité</h5>
                      <ul className="text-sm text-orange-700 space-y-1">
                        <li>• Respiration 4-4-4 pour l'apaisement immédiat</li>
                        <li>• Ancrage physique : pieds au sol</li>
                        <li>• Recadrage mental : "Qu'est-ce que j'apprends ?"</li>
                        <li>• Visualisation positive des solutions</li>
                      </ul>
                    </div>
                    
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <h5 className="font-bold text-yellow-800 mb-2">💫 Confiance en Soi : Carburant de l'Action</h5>
                      <ul className="text-sm text-yellow-700 space-y-1">
                        <li>• Célébrer chaque petite victoire</li>
                        <li>• Journal des réussites quotidiennes</li>
                        <li>• Sortir de sa zone de confort</li>
                        <li>• Le jeu des "3 choses positives" en famille</li>
                      </ul>
                    </div>
                    
                    <div className="bg-indigo-50 rounded-lg p-4">
                      <h5 className="font-bold text-indigo-800 mb-2">🌟 Pensée Positive : Architecture de Votre Réalité</h5>
                      <ul className="text-sm text-indigo-700 space-y-1">
                        <li>• Gratitude matinale : 3 choses chaque jour</li>
                        <li>• Transformer "Je dois" en "Je choisis"</li>
                        <li>• Visualisation créatrice quotidienne</li>
                        <li>• Affirmations personnalisées</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Link 
                      to="/manifestation"
                      className="inline-block bg-gradient-to-r from-teal-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full hover:from-teal-600 hover:to-blue-600 transition duration-300"
                    >
                      Explorer mes techniques mentales
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Mon approche - BOUTONS INTERACTIFS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-peach-50 to-coral-100 rounded-3xl shadow-xl p-8 mb-16 border border-peach-100">
            <div className="text-center mb-16">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Mon approche ? Fun, bienveillante, efficace !
              </h2>
              <p className="text-xl text-purple-600 font-semibold">
                18 ans d'expérience au service de VOTRE réussite
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Bouton Perte de poids */}
              <button
                onClick={() => openModal('perte')}
                className="bg-gradient-to-br from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3 group-hover:animate-bounce">⚖️</div>
                  <h3 className="font-bold text-gray-800 text-left">Perte de poids sans frustration</h3>
                </div>
                <p className="text-gray-600 text-sm text-left">Cliquez pour découvrir ma méthode douce et efficace ✨</p>
              </button>
              
              {/* Bouton Prise de poids */}
              <button
                onClick={() => openModal('prise')}
                className="bg-gradient-to-br from-blue-100 to-blue-200 hover:from-blue-200 hover:to-blue-300 rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3 group-hover:animate-bounce">💪</div>
                  <h3 className="font-bold text-gray-800 text-left">Prise de poids en douceur</h3>
                </div>
                <p className="text-gray-600 text-sm text-left">Découvrez comment reprendre des forces sainement ✨</p>
              </button>
              
              {/* Bouton Récupération */}
              <button
                onClick={() => openModal('sport')}
                className="bg-gradient-to-br from-orange-100 to-orange-200 hover:from-orange-200 hover:to-orange-300 rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3 group-hover:animate-bounce">🏃‍♀️</div>
                  <h3 className="font-bold text-gray-800 text-left">Nutrition sportive complète</h3>
                </div>
                <p className="text-gray-600 text-sm text-left">Performance ET récupération optimisées ✨</p>
              </button>
              
              {/* Bouton Apéros visionnaires - SPÉCIAL */}
              <button
                onClick={() => openModal('apero')}
                className="bg-gradient-to-br from-pink-100 to-purple-200 hover:from-pink-200 hover:to-purple-300 rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl group relative overflow-hidden"
              >
                <div className="absolute top-2 right-2">
                  <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                    NOUVEAU !
                  </span>
                </div>
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3 group-hover:animate-bounce">🥂</div>
                  <h3 className="font-bold text-gray-800 text-left">Apéros visionnaires</h3>
                </div>
                <p className="text-gray-600 text-sm text-left mb-2">(eh oui, on peut rêver ET bien manger !)</p>
                <p className="text-purple-600 text-sm font-semibold text-left">🗓️ Tous les vendredis soir ! Cliquez ici ✨</p>
              </button>

              <button
                onClick={() => openModal('marches')}
                className="bg-gradient-to-br from-cyan-100 to-blue-200 hover:from-cyan-200 hover:to-blue-300 rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl group relative overflow-hidden"
              >
                <div className="absolute top-2 right-2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                    GRATUIT !
                  </span>
                </div>
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3 group-hover:animate-bounce">🌊</div>
                  <h3 className="font-bold text-gray-800 text-left">Marches bien-être côtières</h3>
                </div>
                <p className="text-gray-600 text-sm text-left mb-2">Tous les mardis matin à Pornic</p>
                <p className="text-cyan-600 text-sm font-semibold text-left">🆓 Gratuit & sans réservation ! ✨</p>
              </button>
              
              {/* Bouton Méditation */}
              <button
                onClick={() => openModal('meditation')}
                className="bg-gradient-to-br from-teal-100 to-teal-200 hover:from-teal-200 hover:to-teal-300 rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3 group-hover:animate-bounce">🧘‍♀️</div>
                  <h3 className="font-bold text-gray-800 text-left">Méditation et respiration</h3>
                </div>
                <p className="text-gray-600 text-sm text-left mb-2">pour un mental au top</p>
                <p className="text-teal-600 text-sm text-left">Apaisez votre esprit naturellement ✨</p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MODALS - Pop-ups détaillés */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header du modal */}
            <div className="relative">
              <img 
                src={modalContent[activeModal].image} 
                alt={modalContent[activeModal].title}
                className="w-full h-64 object-cover rounded-t-3xl"
              />
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={closeModal}
                  className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200"
                >
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="absolute bottom-4 left-6">
                <div className="bg-white bg-opacity-90 rounded-2xl px-6 py-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-4xl">{modalContent[activeModal].emoji}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{modalContent[activeModal].title}</h3>
                      <p className="text-gray-600">{modalContent[activeModal].description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contenu du modal */}
            <div className="p-8">
              <div dangerouslySetInnerHTML={{ __html: modalContent[activeModal].content }} />
              
              {/* CTA Button */}
              <div className="mt-8 text-center">
                <Link
                  to={modalContent[activeModal].ctaSpecial && activeModal === 'apero' ? '/aperos' : '/contact'}
                  className={`inline-block font-bold py-4 px-8 rounded-2xl text-lg transition duration-300 transform hover:scale-105 ${
                    modalContent[activeModal].ctaSpecial 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white'
                      : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white'
                  }`}
                >
                  {modalContent[activeModal].cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section vidéos en vedette */}
      {!loading && featuredVideos.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-sky-50 to-azure-100 rounded-3xl shadow-xl p-8 mb-16 border border-sky-100">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Quelques pépites à découvrir 💎
                </h2>
                <p className="text-xl text-gray-600">
                  Un petit avant-goût de ce qui vous attend !
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredVideos.slice(0, 4).map((video) => (
                  <div key={video._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                    <img 
                      src={video.thumbnailUrl} 
                      alt={video.title}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/300x200?text=Vidéo";
                      }}
                    />
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{video.description}</p>
                      <Link 
                        to={`/video/${video._id}`}
                        className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm hover:from-pink-600 hover:to-purple-600 transition duration-300"
                      >
                        Regarder
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <Link 
                  to="/nutrition" 
                  className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300 mr-4"
                >
                  🥗 Voir les vidéos nutrition
                </Link>
                <Link 
                  to="/manifestation" 
                  className="inline-block bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300"
                >
                  ✨ Voir les vidéos manifestation
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section Call to Action */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl p-8 md:p-12 text-white shadow-xl">
            <div className="text-6xl mb-6">🎯</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt(e) à écrire VOTRE histoire du bien-être ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              On commence par quoi ?
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              <Link 
                to="/contact" 
                className="bg-white text-purple-600 font-bold py-4 px-6 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
              >
                📞 Appel découverte gratuit
              </Link>
              <button
                onClick={() => openModal('apero')}
                className="bg-white text-purple-600 font-bold py-4 px-6 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
              >
                🥂 Apéros visionnaires
              </button>
              <Link 
                to="/newsletter" 
                className="bg-white text-purple-600 font-bold py-4 px-6 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
              >
                📧 Recettes bonheur
              </Link>
              <Link 
                to="/premium" 
                className="bg-white text-purple-600 font-bold py-4 px-6 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
              >
                📋 Plan personnalisé
              </Link>
            </div>

            <div className="bg-white/20 rounded-3xl p-8 mb-8">
              <p className="text-2xl font-semibold italic">
                "Ici, on ne compte pas les calories, on compte les sourires !"
              </p>
              <p className="text-lg mt-2">
                - Céline, votre coach nutrition-bonheur
              </p>
            </div>

            <div className="text-center">
              <Link 
                to="/contact"
                className="inline-block bg-white text-purple-600 font-bold py-6 px-12 rounded-full text-xl hover:bg-gray-100 transition duration-300 transform hover:scale-110 shadow-2xl"
              >
                💌 Une question ? Parlons-en !
              </Link>
              <p className="text-white/80 mt-4 text-sm">
                Réponse garantie sous 24h • Céline, à Pornic (44)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;