import React, { useState, useEffect, useContext } from 'react';
import VideoCard from '../components/VideoCard';
import { AuthContext } from '../context/AuthContext';
import SEOHead from '../components/SEOHead';
import API_URL from '../config/api';

const Manifestation = () => {
  const [manifestationVideos, setManifestationVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('videos');
  const { isPremiumUser } = useContext(AuthContext);
  const [activeModal, setActiveModal] = useState(null);



  const articlesData = {
    routine: {
      title: "Les Bienfaits Cachés de la Routine : Pourquoi Notre Cerveau en a Besoin",
      emoji: "🧠",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Découvrez comment la routine optimise votre cerveau et votre bien-être",
      readTime: "12 min de lecture",
      category: "Psychologie",
      summary: "Contrairement aux idées reçues, la routine n'est pas l'ennemie de la créativité mais l'un des outils les plus puissants pour optimiser nos performances mentales.",
      content: `
        <div class="space-y-8">
          <div class="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-purple-800 mb-4">💡 Introduction : Au-delà des Habitudes Contraignantes</h3>
            <p class="text-purple-700 leading-relaxed">
              Contrairement aux idées reçues, la routine n'est pas l'ennemie de la créativité et de la spontanéité. Elle constitue en réalité l'un des outils les plus puissants dont dispose notre cerveau pour optimiser nos performances mentales et notre bien-être général.
            </p>
          </div>

          <div class="space-y-6">
            <div class="bg-green-50 rounded-xl p-6">
              <h4 class="text-lg font-bold text-green-800 mb-3 flex items-center">
                🧠 1. L'Économie Cognitive : Libérer l'Énergie Mentale
              </h4>
              <div class="space-y-3 text-green-700">
                <p><strong>Le Cerveau : Un Organe Économe</strong><br>
                Notre cerveau consomme environ 20% de notre énergie totale quotidienne, bien qu'il ne représente que 2% de notre poids corporel.</p>
                
                <p><strong>La Fatigue Décisionnelle</strong><br>
                Nous prenons approximativement 35 000 décisions par jour. La routine élimine automatiquement des centaines de ces micro-décisions.</p>
                
                <p><strong>L'Automatisation Bénéfique</strong><br>
                Notre cerveau crée des "scripts comportementaux" qui fonctionnent en arrière-plan, libérant notre esprit pour des activités plus complexes.</p>
              </div>
            </div>

            <div class="bg-blue-50 rounded-xl p-6">
              <h4 class="text-lg font-bold text-blue-800 mb-3 flex items-center">
                🛡️ 2. Réduction du Stress et de l'Anxiété
              </h4>
              <div class="space-y-3 text-blue-700">
                <p><strong>Prévisibilité et Sécurité Psychologique</strong><br>
                La routine crée un sentiment de contrôle et de sécurité qui apaise notre système nerveux.</p>
                
                <p><strong>Diminution du Cortisol</strong><br>
                Les routines contribuent à stabiliser nos niveaux de cortisol, créant un environnement hormonal plus équilibré.</p>
                
                <p><strong>Protection contre l'Incertitude</strong><br>
                La routine offre des ancres de stabilité dans un monde en constante évolution.</p>
              </div>
            </div>

            <div class="bg-purple-50 rounded-xl p-6">
              <h4 class="text-lg font-bold text-purple-800 mb-3 flex items-center">
                💚 3. Amélioration de la Santé Mentale Globale
              </h4>
              <div class="space-y-3 text-purple-700">
                <p><strong>Renforcement de l'Estime de Soi</strong><br>
                Chaque routine accomplie avec succès renforce notre confiance en notre capacité à maintenir des engagements.</p>
                
                <p><strong>Création d'un Cadre Structurant</strong><br>
                Les gens qui suivent une routine stable sont souvent plus heureux et plus en forme.</p>
                
                <p><strong>Amélioration de la Qualité du Sommeil</strong><br>
                Les routines du soir préparent progressivement notre corps et notre esprit au repos.</p>
              </div>
            </div>

            <div class="bg-yellow-50 rounded-xl p-6">
              <h4 class="text-lg font-bold text-yellow-800 mb-3 flex items-center">
                🚀 4. Optimisation des Performances Cognitives
              </h4>
              <div class="space-y-3 text-yellow-700">
                <p><strong>Neuro-plasticité et Formation d'Habitudes</strong><br>
                Au fur et à mesure que l'habitude se développe, les neurones économisent beaucoup d'énergie.</p>
                
                <p><strong>Renforcement des Connexions Synaptiques</strong><br>
                La répétition crée des chemins plus efficaces pour l'information dans notre cerveau.</p>
                
                <p><strong>Facilitation de l'Apprentissage</strong><br>
                La routine crée les conditions optimales pour l'apprentissage et l'innovation.</p>
              </div>
            </div>

            <div class="bg-orange-50 rounded-xl p-6">
              <h4 class="text-lg font-bold text-orange-800 mb-3 flex items-center">
                📈 5. Impact sur la Productivité
              </h4>
              <div class="space-y-3 text-orange-700">
                <p><strong>Momentum et Dynamique Positive</strong><br>
                Les routines créent un élan naturel qui facilite la transition d'une activité à l'autre.</p>
                
                <p><strong>Réduction des Résistances Internes</strong><br>
                Une activité routinière rencontre moins de résistance psychologique.</p>
                
                <p><strong>Optimisation Temporelle</strong><br>
                Prendre de bonnes habitudes dès le matin dope votre productivité toute la journée.</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-8 text-center">
            <h4 class="text-xl font-bold mb-4">🌟 Conclusion</h4>
            <p class="text-lg">
              La routine n'est pas l'ennemie de la créativité, mais plutôt son alliée silencieuse. En optimisant le fonctionnement de notre cerveau, elle crée les conditions idéales pour que nous puissions nous épanouir pleinement.
            </p>
          </div>
        </div>
      `
    },
    relations: {
      title: "Les Relations : Réseau de Votre Épanouissement",
      emoji: "🤝",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Maîtrisez l'art des relations humaines authentiques",
      readTime: "15 min de lecture",
      category: "Relations Humaines",
      summary: "Les relations de qualité sont le fondement de notre épanouissement. Découvrez comment développer votre intelligence relationnelle pour créer des connexions authentiques et durables.",
      content: `
        <div class="space-y-8">
          <div class="bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-rose-800 mb-4">👥 L'Être Humain, Animal Social</h3>
            <p class="text-rose-700 leading-relaxed">
              Nous sommes des êtres fondamentalement sociaux. La qualité de nos relations détermine notre bonheur, notre succès et notre sens de l'existence. Investir dans vos relations, c'est investir dans votre avenir.
            </p>
          </div>

          <div class="bg-blue-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-blue-800 mb-3 flex items-center">
              👂 L'Écoute Active : Clé de la Connexion Authentique
            </h4>
            <p class="text-blue-700 mb-4">
              L'écoute véritable est un art rare dans notre société de la distraction permanente. Celui qui sait écouter détient un pouvoir immense.
            </p>
            
            <div class="bg-white rounded-lg p-4 mb-4">
              <h5 class="font-bold text-blue-800 mb-2">🎯 Maîtrise de l'Écoute :</h5>
              <ul class="list-disc list-inside text-blue-700 space-y-1">
                <li><strong>Présence totale :</strong> rangez votre téléphone, regardez dans les yeux</li>
                <li><strong>Écoute sans jugement :</strong> suspendez vos opinions personnelles</li>
                <li><strong>Reformulation :</strong> "Si je comprends bien, tu dis que..."</li>
                <li><strong>Questions ouvertes :</strong> "Comment te sens-tu par rapport à ça ?"</li>
                <li><strong>Silence constructif :</strong> laissez des pauses pour permettre l'approfondissement</li>
              </ul>
            </div>

            <div class="bg-blue-100 rounded-lg p-4">
              <h5 class="font-bold text-blue-800 mb-2">✨ Bénéfices Transformateurs :</h5>
              <ul class="list-disc list-inside text-blue-700 space-y-1">
                <li>Renforcement des liens existants</li>
                <li>Attraction de nouvelles relations de qualité</li>
                <li>Résolution plus facile des conflits</li>
                <li>Développement de votre intelligence émotionnelle</li>
              </ul>
            </div>
          </div>

          <div class="bg-green-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-green-800 mb-3 flex items-center">
              💚 L'Empathie : Pont Vers l'Autre
            </h4>
            <p class="text-green-700 mb-4">
              L'empathie n'est pas de la faiblesse, c'est une force qui vous permet de comprendre et d'influencer positivement votre environnement.
            </p>
            
            <div class="bg-white rounded-lg p-4">
              <h5 class="font-bold text-green-800 mb-2">🌱 Développement de l'Empathie :</h5>
              <ul class="list-disc list-inside text-green-700 space-y-1">
                <li><strong>Observez les émotions non verbales :</strong> posture, expressions, tonalité</li>
                <li><strong>Posez-vous la question :</strong> "Que ressentirait-il si j'étais à sa place ?"</li>
                <li><strong>Validez les émotions</strong> sans forcément être d'accord avec les actions</li>
                <li><strong>Exprimez votre compréhension :</strong> "Je vois que c'est important pour toi"</li>
              </ul>
            </div>
          </div>

          <div class="bg-orange-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-orange-800 mb-3 flex items-center">
              🗣️ La Communication Assertive : Expression de Votre Vérité
            </h4>
            <p class="text-orange-700 mb-4">
              Savoir s'exprimer clairement et respectueusement est essentiel pour maintenir des relations saines et obtenir ce que vous voulez dans la vie.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-orange-800 mb-2">💬 Principes de Communication :</h5>
                <ul class="list-disc list-inside text-orange-700 space-y-1 text-sm">
                  <li>Utilisez le "Je" plutôt que le "Tu"</li>
                  <li>Soyez spécifique dans vos demandes</li>
                  <li>Exprimez vos besoins clairement</li>
                  <li>Choisissez le bon moment et lieu</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-orange-800 mb-2">🤝 Gestion des Conflits :</h5>
                <ul class="list-disc list-inside text-orange-700 space-y-1 text-sm">
                  <li>Respirez avant de réagir</li>
                  <li>Cherchez d'abord à comprendre</li>
                  <li>Focalisez-vous sur les solutions</li>
                  <li>Trouvez des compromis gagnant-gagnant</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl p-8 text-center">
            <h4 class="text-xl font-bold mb-4">🌟 Conclusion Relations</h4>
            <p class="text-lg">
              Investir dans vos relations, c'est investir dans votre bonheur et votre réussite. Chaque interaction est une opportunité de créer du lien et de l'harmonie.
            </p>
          </div>
        </div>
      `
    },
    objectifs: {
      title: "Les Objectifs : Boussole de Votre Existence",
      emoji: "🎯",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Transformez vos rêves en réalité grâce à des objectifs bien définis",
      readTime: "18 min de lecture",
      category: "Développement Personnel",
      summary: "Sans objectifs clairs, vous naviguez à vue dans l'océan de la vie. Découvrez comment définir, planifier et atteindre vos objectifs pour créer l'existence que vous désirez vraiment.",
      content: `
        <div class="space-y-8">
          <div class="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-purple-800 mb-4">🧭 Direction = Destination</h3>
            <p class="text-purple-700 leading-relaxed">
              Sans objectifs clairs, vous naviguez à vue dans l'océan de la vie. Vos objectifs sont votre boussole, votre carte routière vers l'existence que vous désirez vraiment.
            </p>
          </div>

          <div class="bg-yellow-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-yellow-800 mb-3 flex items-center">
              🔍 La Clarification : Fondation de Tout Succès
            </h4>
            <p class="text-yellow-700 mb-4">
              Avant de partir en voyage, vous devez savoir où vous allez. La clarification de vos objectifs détermine la qualité de votre parcours.
            </p>
            
            <div class="bg-white rounded-lg p-4 mb-4">
              <h5 class="font-bold text-yellow-800 mb-2">📋 Processus de Clarification :</h5>
              <ul class="list-disc list-inside text-yellow-700 space-y-1">
                <li><strong>Vision Globale :</strong> Où voulez-vous être dans 10 ans ?</li>
                <li><strong>Segmentation :</strong> Divisez en objectifs 5 ans, 1 an, 6 mois, 1 mois</li>
                <li><strong>Spécificité :</strong> Remplacez "être en forme" par "courir 10km en moins de 50 minutes"</li>
                <li><strong>Alignement :</strong> Vos objectifs reflètent-ils vos valeurs ?</li>
              </ul>
            </div>

            <div class="bg-yellow-100 rounded-lg p-4">
              <h5 class="font-bold text-yellow-800 mb-2">❓ Questions Révélatrices :</h5>
              <ul class="list-disc list-inside text-yellow-700 space-y-1">
                <li>Qu'est-ce qui vous excite vraiment dans la vie ?</li>
                <li>Quelles sont vos valeurs non négociables ?</li>
                <li>Que regretteriez-vous de ne pas avoir essayé ?</li>
                <li>Quelle contribution voulez-vous apporter au monde ?</li>
              </ul>
            </div>
          </div>

          <div class="bg-blue-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-blue-800 mb-3 flex items-center">
              📐 La Planification : Architecture de la Réussite
            </h4>
            <p class="text-blue-700 mb-4">
              Un objectif sans plan reste un rêve. La planification transforme vos aspirations en réalité tangible.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-blue-800 mb-2">🎯 Méthode SMART Avancée :</h5>
                <ul class="list-disc list-inside text-blue-700 space-y-1 text-sm">
                  <li><strong>S</strong>pécifique : Définissez précisément</li>
                  <li><strong>M</strong>esurable : Critères quantifiables</li>
                  <li><strong>A</strong>tteignable : Challengeant mais réaliste</li>
                  <li><strong>R</strong>elevant : Aligné avec vos valeurs</li>
                  <li><strong>T</strong>emporel : Date limite claire</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-blue-800 mb-2">🔧 Stratégie de Décomposition :</h5>
                <ul class="list-disc list-inside text-blue-700 space-y-1 text-sm">
                  <li>Divisez en étapes intermédiaires</li>
                  <li>Identifiez les ressources nécessaires</li>
                  <li>Anticipez les obstacles potentiels</li>
                  <li>Créez des indicateurs de progression</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-green-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-green-800 mb-3 flex items-center">
              🚀 Le Passage à l'Action : Alchimie de la Transformation
            </h4>
            <p class="text-green-700 mb-4">
              L'action est la différence entre ceux qui rêvent et ceux qui réalisent. Sans action, même le plus beau des plans reste lettre morte.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-green-800 mb-2">⚡ Principes d'Action Efficace :</h5>
                <ul class="list-disc list-inside text-green-700 space-y-1 text-sm">
                  <li>Commencez petit : 1% d'amélioration quotidienne</li>
                  <li>Priorité absolue : 3 actions à fort impact</li>
                  <li>Ritualisation : Transformez en habitudes</li>
                  <li>Mesure constante : Trackez quotidiennement</li>
                </ul>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h5 class="font-bold text-green-800 mb-2">💪 Dépassement de la Procrastination :</h5>
                <ul class="list-disc list-inside text-green-700 space-y-1 text-sm">
                  <li>Technique Pomodoro : 25 min concentré</li>
                  <li>Règle des 2 minutes : Action immédiate</li>
                  <li>Environnement optimisé : Supprimez distractions</li>
                  <li>Récompenses intermédiaires : Célébrez les étapes</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="bg-purple-50 rounded-xl p-6">
            <h4 class="text-lg font-bold text-purple-800 mb-3 flex items-center">
              📊 Le Suivi et l'Ajustement : Navigation Dynamique
            </h4>
            <p class="text-purple-700 mb-4">
              La vie est mouvement, vos objectifs doivent s'adapter. Un bon système de suivi vous permet de rester sur la bonne trajectoire tout en gardant la flexibilité nécessaire.
            </p>
            
            <div class="bg-white rounded-lg p-4">
              <h5 class="font-bold text-purple-800 mb-2">📅 Système de Suivi :</h5>
              <ul class="list-disc list-inside text-purple-700 space-y-1">
                <li><strong>Révision hebdomadaire :</strong> Qu'est-ce qui a fonctionné ?</li>
                <li><strong>Révision mensuelle :</strong> Suis-je sur la bonne trajectoire ?</li>
                <li><strong>Révision trimestrielle :</strong> Mes objectifs sont-ils alignés ?</li>
                <li><strong>Révision annuelle :</strong> Bilan complet et redéfinition</li>
              </ul>
            </div>
          </div>

          <div class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-8">
            <h4 class="text-xl font-bold mb-4 text-center">🌟 L'Harmonie des 4 Piliers</h4>
            <p class="text-lg mb-4">
              Ces quatre piliers ne fonctionnent pas de manière isolée. Ils s'entrelacent et se renforcent mutuellement pour créer une existence épanouie et significative.
            </p>
            <div class="bg-white/20 rounded-lg p-4">
              <h5 class="font-bold mb-2">🎯 Votre Plan d'Action Immédiat :</h5>
              <ol class="list-decimal list-inside space-y-1">
                <li>Choisissez UN pilier à améliorer cette semaine</li>
                <li>Définissez UNE action concrète à mettre en place dès aujourd'hui</li>
                <li>Créez UN système de suivi simple pour mesurer vos progrès</li>
                <li>Partagez votre engagement avec UNE personne de confiance</li>
              </ol>
            </div>
            <p class="text-lg font-bold text-center mt-4">
              Le voyage vers une vie exceptionnelle commence par un premier pas. Ce premier pas, c'est maintenant.
            </p>
          </div>
        </div>
      `
    }
  };

  const openModal = (modalKey) => {
    setActiveModal(modalKey);
  };

  const closeModal = () => {
    setActiveModal(null);
  };
  
  useEffect(() => {
    const fetchManifestationVideos = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        const response = await fetch(`${API_URL}/api/videos?category=manifestation`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setManifestationVideos(data);
          setError(null);
        } else {
          throw new Error('Échec de récupération des vidéos manifestation');
        }
      } catch (err) {
        console.error('Erreur lors du chargement des vidéos manifestation:', err);
        setError('Impossible de charger les vidéos manifestation.');
        setManifestationVideos([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchManifestationVideos();
  }, [isPremiumUser]);

  const filteredVideos = manifestationVideos.filter(video =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    video.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const manifestationSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Coaching Manifestation",
    "provider": {
      "@type": "Person",
      "name": "Céline",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pornic",
        "postalCode": "44210",
        "addressCountry": "FR"
      }
    },
    "description": "Techniques de manifestation et développement personnel à Pornic",
    "areaServed": "Loire-Atlantique",
    "url": "https://votre-site.com/manifestation"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      <SEOHead
        title="Techniques de Manifestation | Coach Mental Pornic - Céline"
        description="🌟 Développez votre pouvoir de manifestation avec Céline à Pornic ! Visualisation, loi d'attraction, objectifs. Transformez vos rêves en réalité."
        keywords="manifestation pornic, loi attraction, coach mental, développement personnel, visualisation, objectifs de vie, coaching bien-être pornic"
        ogImage="https://votre-site.com/images/manifestation-celine.jpg"
        canonicalUrl="https://votre-site.com/manifestation"
        schema={manifestationSchema}
      />
      
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4">✨</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Coach Manifestation Pornic | Céline - Transformez vos Rêves en Réalité
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Transformez vos rêves en réalité grâce à des techniques éprouvées et bienveillantes 🌟
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Salut les <strong>rêveurs et rêveuses</strong> ! Ici, on explore ensemble l'univers magique de la manifestation.
                  Pas de poudre de perlimpinpin, mais des outils concrets pour <em>vraiment</em> transformer votre vie ! ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-cream-50 to-vanilla-100 rounded-2xl shadow-xl p-2 border border-cream-100">
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setActiveTab('videos')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'videos'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🎥 Mes Vidéos Manifestation
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'guide'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                📖 Guide Complet
              </button>
              <button
                onClick={() => setActiveTab('tools')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'tools'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🛠️ Outils Pratiques
              </button>

              <button
                onClick={() => setActiveTab('articles')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'articles'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                📚 Articles
              </button>
              <button
                onClick={() => setActiveTab('testimonials')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'testimonials'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                💫 Témoignages
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Onglet Vidéos */}
        {activeTab === 'videos' && (
          <div className="space-y-12">
            {/* Introduction personnelle - Style harmonisé */}
            <div className="bg-gradient-to-br from-peach-50 to-coral-100 rounded-3xl shadow-xl p-8 border border-peach-100">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="text-center lg:text-left mb-6">
                    <div className="text-5xl mb-4">🔮</div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      18 ans d'expérience dans la manifestation !
                    </h2>
                  </div>
                  <div className="space-y-4 text-gray-700">
                    <p className="text-lg">
                      Il y a 5 ans, j'ai découvert quelque chose d'extraordinaire : la <strong>manifestation</strong> et la <strong>visualisation</strong> !
                    </p>
                    <p className="text-lg">
                      Depuis, j'organise des <em>"apéros visionnaires"</em> sur Pornic et sa région. Imaginez : un verre de kombucha à la main (ou un thé drainant pour les plus sages), on se retrouve pour visualiser nos rêves les plus fous et les voir se réaliser.
                    </p>
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4">
                      <p className="font-semibold italic text-center">
                        Mon credo : Finie la pensée magique ! Place à la manifestation consciente, aux visualisations puissantes et aux techniques qui marchent vraiment ! ✨
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">🎯</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Objectifs clairs</h3>
                    <p className="text-gray-600 text-sm">Définir et atteindre</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">🧘‍♀️</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Visualisations</h3>
                    <p className="text-gray-600 text-sm">Techniques puissantes</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">💫</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Affirmations</h3>
                    <p className="text-gray-600 text-sm">Qui transforment la réalité</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">🌙</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Apéros visionnaires</h3>
                    <p className="text-gray-600 text-sm">Des moments magiques !</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Barre de recherche - Style harmonisé */}
            <div className="bg-gradient-to-br from-sky-50 to-azure-100 rounded-3xl shadow-xl p-8 border border-sky-100">
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher une vidéo manifestation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none text-lg bg-white text-gray-900 placeholder-gray-500"
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Vidéos manifestation */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                🎬 MES VIDÉOS MANIFESTATION
              </h2>
              
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Chargement des vidéos...</p>
                </div>
              ) : error ? (
                <div className="text-center py-12 bg-red-50 rounded-2xl">
                  <p className="text-red-600">{error}</p>
                </div>
              ) : filteredVideos.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                  <p className="text-gray-600">
                    {searchTerm ? 'Aucune vidéo trouvée pour cette recherche.' : 'Aucune vidéo manifestation disponible pour le moment.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredVideos.map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Onglet Guide Complet */}
        {activeTab === 'guide' && (
          <div className="space-y-12">
            {/* Introduction au guide - Style harmonisé */}
            <div className="bg-gradient-to-br from-sky-50 to-azure-100 rounded-3xl shadow-xl p-8 border border-sky-100">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">📚</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">GUIDE COMPLET DE LA MANIFESTATION</h2>
                <p className="text-xl text-gray-600">Tout ce que vous devez savoir pour commencer votre transformation</p>
              </div>

              <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-3xl p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">⚡ QU'EST-CE QUE LA MANIFESTATION ?</h3>
                </div>
                <div className="max-w-4xl mx-auto space-y-4">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    La manifestation est l'art de <strong>transformer vos pensées et vos émotions en réalité tangible</strong>. 
                    C'est un processus conscient qui combine visualisation, émotion positive, action alignée et gratitude.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed bg-white/60 rounded-2xl p-6 italic">
                    ⚡ Important : La manifestation N'EST PAS DE LA MAGIE, mais plutôt une science de l'esprit qui utilise les lois universelles de l'attraction et de la création pour transformer votre réalité intérieure en expérience extérieure.
                  </p>
                </div>
              </div>
            </div>

            {/* Principes Fondamentaux */}
            <div className="bg-gradient-to-br from-mint-50 to-sage-100 rounded-3xl shadow-xl p-8 border border-mint-100">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                🎯 PRINCIPES FONDAMENTAUX
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-4xl mb-4 text-center">🧲</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">LOI D'ATTRACTION</h3>
                  <p className="text-gray-600 text-center">Ce sur quoi vous vous concentrez s'amplifie dans votre vie</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-4xl mb-4 text-center">💭</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">POUVOIR DE L'INTENTION</h3>
                  <p className="text-gray-600 text-center">Vos intentions claires dirigent l'énergie vers vos objectifs</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-4xl mb-4 text-center">🎯</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">ACTION ALIGNÉE</h3>
                  <p className="text-gray-600 text-center">Combinez visualisation et actions concrètes pour réussir</p>
                </div>
              </div>
            </div>

            {/* Programme d'apprentissage */}
            <div className="bg-gradient-to-br from-lavender-50 to-violet-100 rounded-3xl shadow-xl p-8 border border-lavender-100">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                📅 VOTRE PROGRAMME DE DÉMARRAGE (6 SEMAINES)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
                  <h3 className="text-xl font-bold text-green-800 mb-4">🌱 SEMAINE 1-2 : FONDATIONS</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Comprendre les bases de la manifestation</li>
                    <li>• Méditation quotidienne (5-10 min/jour)</li>
                    <li>• Commencer le journal de gratitude</li>
                    <li>• Identifier vos désirs les plus profonds</li>
                    <li>• Créer votre premier tableau de vision</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
                  <h3 className="text-xl font-bold text-blue-800 mb-4">🌿 SEMAINE 3-4 : APPROFONDISSEMENT</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Augmenter la méditation (15-20 min/jour)</li>
                    <li>• Pratiquer la visualisation créatrice quotidiennement</li>
                    <li>• Affiner et préciser vos objectifs</li>
                    <li>• Intégrer des affirmations positives</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                  <h3 className="text-xl font-bold text-purple-800 mb-4">🌸 MOIS 2-3 : INTÉGRATION</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Maintenir la routine établie</li>
                    <li>• Observer les premiers signes de manifestation</li>
                    <li>• Ajuster vos techniques selon vos résultats</li>
                    <li>• Célébrer chaque petit progrès</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
                  <h3 className="text-xl font-bold text-yellow-800 mb-4">🌟 MOIS 4-6 : MAÎTRISE</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Pratiquer de manière intuitive et naturelle</li>
                    <li>• Manifester des objectifs plus ambitieux</li>
                    <li>• Partager votre expérience avec d'autres</li>
                    <li>• Devenir un modèle d'inspiration</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Erreurs à éviter */}
            <div className="bg-gradient-to-br from-orange-50 to-peach-100 rounded-3xl shadow-xl p-8 border border-orange-100">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                ⚠️ ERREURS COMMUNES À ÉVITER
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow">
                    <div className="text-red-500 text-xl">❌</div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Impatience excessive</h4>
                      <p className="text-gray-600 text-sm">La manifestation demande du temps et de la constance</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow">
                    <div className="text-red-500 text-xl">❌</div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Objectifs flous</h4>
                      <p className="text-gray-600 text-sm">Soyez précis dans ce que vous voulez manifester</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow">
                    <div className="text-red-500 text-xl">❌</div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Négativité persistante</h4>
                      <p className="text-gray-600 text-sm">Surveillez vos pensées et réorientez-les positivement</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-white rounded-lg p-4 shadow">
                    <div className="text-red-500 text-xl">❌</div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Manque d'action</h4>
                      <p className="text-gray-600 text-sm">La manifestation nécessite des actions alignées</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Onglet Outils Pratiques */}
        {activeTab === 'tools' && (
          <div className="space-y-12">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                🛠️ VOS OUTILS DE MANIFESTATION
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Journal de gratitude */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">📖</div>
                    <h3 className="text-2xl font-bold text-gray-800">JOURNAL DE GRATITUDE</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Commencez et terminez chaque journée en notant ce pour quoi vous êtes reconnaissant(e).
                  </p>
                  <div className="bg-white rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Structure quotidienne :</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• <strong>3</strong> gratitudes du matin</li>
                      <li>• <strong>3</strong> moments positifs de la journée</li>
                      <li>• <strong>1</strong> intention claire pour demain</li>
                    </ul>
                  </div>
                  <div className="bg-green-100 rounded-lg p-3">
                    <p className="text-sm font-semibold text-green-800">
                      🧠 Impact scientifique : La gratitude active les neurotransmetteurs du bonheur et reprogramme le cerveau vers la positivité.
                    </p>
                  </div>
                </div>

                {/* Tableau de vision */}
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🖼️</div>
                    <h3 className="text-2xl font-bold text-gray-800">TABLEAU DE VISION NUMÉRIQUE</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Créez votre tableau de vision personnalisé pour maintenir vos objectifs toujours présents à l'esprit.
                  </p>
                  <div className="bg-white rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Éléments à inclure :</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Images représentant vos objectifs</li>
                      <li>• Affirmations positives personnalisées</li>
                      <li>• Dates et échéances précises</li>
                      <li>• Citations inspirantes qui vous motivent</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-100 rounded-lg p-3">
                    <p className="text-sm font-semibold text-yellow-800">
                      ⏰ Utilisation optimale : Regardez votre tableau chaque matin et chaque soir pendant au moins 5 minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Exercice de manifestation en 5 étapes */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">⭐</div>
                <h2 className="text-3xl font-bold mb-4">EXERCICE DE MANIFESTATION EN 5 ÉTAPES</h2>
                <p className="text-xl opacity-90">Votre routine quotidienne pour manifester efficacement</p>
              </div>
              
              <div className="max-w-4xl mx-auto">
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <span className="bg-white text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-0.5">1</span>
                    <span>Définissez clairement votre objectif (soyez précis !)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-white text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-0.5">2</span>
                    <span>Écrivez-le en détail comme s'il était déjà accompli</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-white text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-0.5">3</span>
                    <span>Visualisez-le pendant 5 minutes avec tous vos sens</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-white text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-0.5">4</span>
                    <span>Ressentez la joie de cette réalisation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-white text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-0.5">5</span>
                    <span>Notez 3 actions concrètes que vous pouvez faire dès aujourd'hui</span>
                  </li>
                </ol>
                <div className="bg-white/20 rounded-2xl p-6 mt-8">
                  <p className="text-center text-xl font-semibold italic">
                    "Je m'engage à pratiquer la manifestation avec constance, foi et gratitude. Je crois en mon pouvoir de créer la vie que je mérite."
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nouvel Onglet Articles */}
        {activeTab === 'articles' && (
          <div className="space-y-12">
            {/* Section Articles */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📚</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  ARTICLES DE DÉVELOPPEMENT PERSONNEL
                </h2>
                <p className="text-xl text-gray-600">Découvrez des contenus approfondis pour enrichir votre pratique</p>
              </div>

              {/* Grille d'articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Article Routine */}
                <div 
                  onClick={() => openModal('routine')}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
                >
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4 group-hover:animate-bounce">🧠</div>
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                      Psychologie
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                      Les Bienfaits Cachés de la Routine
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Pourquoi notre cerveau en a besoin
                    </p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Découvrez comment la routine optimise vos performances mentales et votre bien-être, contrairement aux idées reçues.
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      12 min de lecture
                    </span>
                    <span className="text-blue-600 font-semibold group-hover:text-blue-800">
                      Lire l'article →
                    </span>
                  </div>
                </div>

                {/* Article Relations */}
                <div 
                  onClick={() => openModal('relations')}
                  className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
                >
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4 group-hover:animate-bounce">🤝</div>
                    <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                      Relations Humaines
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                      Les Relations : Réseau de Votre Épanouissement
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Maîtrisez l'art des relations humaines authentiques
                    </p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Développez votre intelligence relationnelle pour créer des connexions authentiques et durables.
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      15 min de lecture
                    </span>
                    <span className="text-pink-600 font-semibold group-hover:text-pink-800">
                      Lire l'article →
                    </span>
                  </div>
                </div>

                {/* Article Objectifs */}
                <div 
                  onClick={() => openModal('objectifs')}
                  className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
                >
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4 group-hover:animate-bounce">🎯</div>
                    <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                      Développement Personnel
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                      Les Objectifs : Boussole de Votre Existence
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Transformez vos rêves en réalité
                    </p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Découvrez comment définir, planifier et atteindre vos objectifs pour créer l'existence que vous désirez.
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      18 min de lecture
                    </span>
                    <span className="text-indigo-600 font-semibold group-hover:text-indigo-800">
                      Lire l'article →
                    </span>
                  </div>
                </div>

                {/* Placeholder pour futurs articles */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <div className="text-4xl mb-4 opacity-50">📝</div>
                    <h3 className="text-xl font-bold text-gray-500 mb-2">
                      Prochain Article
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Nouveaux contenus en préparation...
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <div className="text-4xl mb-4 opacity-50">✨</div>
                    <h3 className="text-xl font-bold text-gray-500 mb-2">
                      Article à Venir
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Restez connecté(e) pour plus de contenu !
                    </p>
                  </div>
                </div>
              </div>

              {/* Section informative */}
              <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-3xl p-8 mt-12">
                <div className="text-center">
                  <div className="text-4xl mb-4">💡</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Pourquoi lire nos articles ?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="text-center">
                      <div className="text-2xl mb-2">🧠</div>
                      <h4 className="font-bold text-gray-800 mb-2">Science & Pratique</h4>
                      <p className="text-gray-600 text-sm">Contenus basés sur la recherche scientifique</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl mb-2">📖</div>
                      <h4 className="font-bold text-gray-800 mb-2">Approfondissement</h4>
                      <p className="text-gray-600 text-sm">Explorez les concepts en profondeur</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl mb-2">🚀</div>
                      <h4 className="font-bold text-gray-800 mb-2">Application</h4>
                      <p className="text-gray-600 text-sm">Conseils pratiques et exercices concrets</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Onglet Témoignages */}
        {activeTab === 'testimonials' && (
          <div className="space-y-12">
            <section className="text-center">
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">HISTOIRES DE TRANSFORMATION</h2>
              <p className="text-xl text-gray-600">Découvrez comment la manifestation a changé leur vie</p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Témoignage Marie */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    M
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">MARIE, 34 ANS</h3>
                  <p className="text-blue-600 font-semibold">Transformation Professionnelle</p>
                </div>
                <blockquote className="text-gray-700 italic mb-6">
                  "En 8 mois de pratique assidue, j'ai réussi à changer complètement de carrière et à créer l'entreprise de mes rêves."
                </blockquote>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2">🎯</span>
                    <span><strong>Objectif :</strong> Créer sa propre entreprise de coaching</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-blue-500 mr-2">⏰</span>
                    <span><strong>Délai :</strong> 8 mois de manifestation quotidienne</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-2">✨</span>
                    <span><strong>Résultat :</strong> Entreprise florissante, liberté financière</span>
                  </div>
                </div>
              </div>

              {/* Témoignage Thomas */}
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    T
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">THOMAS, 28 ANS</h3>
                  <p className="text-pink-600 font-semibold">Relations Amoureuses</p>
                </div>
                <blockquote className="text-gray-700 italic mb-6">
                  "Grâce à la manifestation, j'ai attiré l'amour de ma vie. Nous nous sommes fiancés 6 mois après notre rencontre !"
                </blockquote>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2">💕</span>
                    <span><strong>Objectif :</strong> Trouver l'âme sœur</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-blue-500 mr-2">📅</span>
                    <span><strong>Pratique :</strong> Visualisation quotidienne pendant 4 mois</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-2">⏰</span>
                    <span><strong>Délai :</strong> 6 mois de pratique assidue</span>
                  </div>
                </div>
              </div>

              {/* Témoignage Sophie */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    S
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">SOPHIE, 41 ANS</h3>
                  <p className="text-green-600 font-semibold">Bien-être Personnel</p>
                </div>
                <blockquote className="text-gray-700 italic mb-6">
                  "Mon niveau de bien-être et de confiance en moi a complètement évolué depuis que je pratique la manifestation quotidiennement."
                </blockquote>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2">🌱</span>
                    <span><strong>Changements :</strong> Confiance, sérénité, joie de vivre</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-blue-500 mr-2">💪</span>
                    <span>Amélioration de la confiance en soi</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2">🧘</span>
                    <span>Réduction significative du stress</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-2">🤝</span>
                    <span>Relations interpersonnelles harmonieuses</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-yellow-500 mr-2">😊</span>
                    <span>Sentiment d'épanouissement et de joie</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ressources complémentaires */}
            <section className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                📚 RESSOURCES COMPLÉMENTAIRES
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    📖 Livres Recommandés
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• "Le Secret" - Rhonda Byrne</li>
                    <li>• "Demandez et vous recevrez" - Esther Hicks</li>
                    <li>• "The Power of Now" - Eckhart Tolle</li>
                    <li>• "Créez la vie de vos rêves" - Wayne Dyer</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    📱 Applications Utiles
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Insight Timer (méditation)</li>
                    <li>• Gratitude Journal</li>
                    <li>• Vision Board Apps</li>
                    <li>• Manifestation Tracker</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    🤝 Communauté et Soutien
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Groupes de manifestation locaux</li>
                    <li>• Forums en ligne dédiés</li>
                    <li>• Coaching personnalisé</li>
                    <li>• Ateliers et séminaires</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Modal pour les articles */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header du modal */}
            <div className="relative">
              <img 
                src={articlesData[activeModal].image} 
                alt={articlesData[activeModal].title}
                className="w-full h-64 object-cover rounded-t-3xl"
              />
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition duration-300"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {/* Overlay avec titre */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-t-3xl">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">{articlesData[activeModal].emoji}</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {articlesData[activeModal].category}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    {articlesData[activeModal].readTime}
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-2">{articlesData[activeModal].title}</h2>
                <p className="text-lg opacity-90">{articlesData[activeModal].description}</p>
              </div>
            </div>

            {/* Contenu du modal */}
            <div className="p-8">
              {/* Résumé */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <span className="text-2xl mr-2">📋</span>
                  Résumé de l'article
                </h3>
                <p className="text-gray-700 leading-relaxed italic">
                  {articlesData[activeModal].summary}
                </p>
              </div>

              {/* Contenu principal */}
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: articlesData[activeModal].content }}
              />

              {/* Actions */}
              <div className="mt-8 text-center">
                <button
                  onClick={closeModal}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  Fermer l'article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Citation finale */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🌟</div>
          <blockquote className="text-2xl md:text-3xl font-bold italic mb-6">
            "Vos pensées créent votre réalité. Choisissez-les avec amour !"
          </blockquote>
          <p className="text-lg opacity-90 mb-8">- Céline, votre guide manifestation</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <a 
              href="/contact" 
              className="bg-white text-purple-600 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105"
            >
              💫 Séance découverte manifestation
            </a>
            <a 
              href="/premium" 
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-full transition duration-300 transform hover:scale-105"
            >
              ⭐ Accès Premium
            </a>
          </div>

          <div className="bg-white/20 rounded-3xl p-6">
            <p className="text-xl font-semibold italic">
              "Ici, on transforme les rêves en réalité, une pensée positive à la fois !"
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Manifestation;