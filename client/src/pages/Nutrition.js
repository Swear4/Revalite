import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import { AuthContext } from '../context/AuthContext';
import SEOHead from '../components/SEOHead';
import API_URL from '../config/api';

const Nutrition = () => {
  const [nutritionVideos, setNutritionVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('videos');
  const [activeModal, setActiveModal] = useState(null);
  const [visibleQuestions, setVisibleQuestions] = useState([]);
  const { isPremiumUser } = useContext(AuthContext);

  // Données des articles - nouveau contenu
  const articlesData = {
    equilibre: {
      title: "Alimentation équilibrée : tout ce que vous devez savoir",
      emoji: "🍎",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Le guide complet pour adopter une alimentation vraiment équilibrée",
      readTime: "15 min de lecture",
      category: "Fondamentaux",
      summary: "Découvrez comment composer des repas équilibrés qui vous apportent énergie et vitalité au quotidien.",
      questions: [
        "Vous vous demandez comment adopter une alimentation vraiment équilibrée ?",
        "Quels sont les nutriments indispensables à votre santé ?",
        "Comment composer des repas qui vous apportent énergie et vitalité au quotidien ?",
        "Découvrez les réponses à toutes vos questions nutritionnelles dans ce guide complet."
      ],
      content: `
        <div class="space-y-8">
          <div class="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-green-800 mb-4">🌱 Qu'est-ce qu'une alimentation équilibrée ?</h3>
            <p class="text-green-700 leading-relaxed mb-4">
              Une alimentation équilibrée, c'est bien plus qu'un simple régime. Il s'agit d'adopter une approche nutritionnelle qui fournit à votre organisme tous les éléments dont il a besoin pour fonctionner de manière optimale.
            </p>
            <div class="bg-white rounded-lg p-4">
              <p class="text-gray-700">
                L'équilibre nutritionnel repose sur l'apport adéquat de macro-nutriments (protéines, lipides, glucides) et de micro-nutriments (vitamines et minéraux), tout en respectant vos besoins énergétiques individuels.
              </p>
            </div>
          </div>

          <div class="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-orange-800 mb-4">💪 Pourquoi les protéines sont-elles si importantes ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-orange-700 mb-2">🔧 Rôles des protéines :</h4>
                <p class="text-gray-700 mb-2">Les protéines sont les véritables "bâtisseurs" de votre corps :</p>
                <ul class="list-disc list-inside text-gray-600 space-y-1">
                  <li>Construction et réparation des tissus (muscles, peau, organes)</li>
                  <li>Production d'enzymes et d'hormones</li>
                  <li>Renforcement du système immunitaire</li>
                </ul>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-orange-50 rounded-lg p-4">
                  <h4 class="font-bold text-orange-700 mb-2">🥩 Protéines animales :</h4>
                  <ul class="text-sm text-gray-600 space-y-1">
                    <li>• Viandes maigres (volaille, bœuf)</li>
                    <li>• Poissons et fruits de mer</li>
                    <li>• Œufs</li>
                    <li>• Produits laitiers</li>
                  </ul>
                </div>
                <div class="bg-green-50 rounded-lg p-4">
                  <h4 class="font-bold text-green-700 mb-2">🌱 Protéines végétales :</h4>
                  <ul class="text-sm text-gray-600 space-y-1">
                    <li>• Légumineuses (lentilles, haricots)</li>
                    <li>• Quinoa et graines</li>
                    <li>• Noix et oléagineux</li>
                    <li>• Tofu et dérivés du soja</li>
                  </ul>
                </div>
              </div>
              
              <div class="bg-orange-50 rounded-lg p-4">
                <h4 class="font-bold text-orange-700 mb-2">📏 Besoins en protéines :</h4>
                <p class="text-gray-700">
                  <strong>Adulte sédentaire :</strong> 0,8 à 1,2g par kg de poids corporel<br>
                  <strong>Activité physique régulière :</strong> 1,6 à 2g par kg de poids corporel
                </p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-yellow-800 mb-4">🥑 Les lipides : faut-il vraiment les craindre ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-yellow-700 mb-2">💡 Pourquoi votre corps a besoin de lipides :</h4>
                <ul class="list-disc list-inside text-gray-700 space-y-1">
                  <li>Constitution des membranes cellulaires</li>
                  <li>Production d'hormones essentielles</li>
                  <li>Absorption des vitamines A, D, E et K</li>
                </ul>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-green-50 rounded-lg p-4">
                  <h4 class="font-bold text-green-700 mb-2">✅ Graisses à privilégier :</h4>
                  <ul class="text-sm text-gray-600 space-y-1">
                    <li>• Huile d'olive, avocat, amandes</li>
                    <li>• Poissons gras, noix, graines de lin</li>
                    <li>• Oméga-3 pour le cœur et le cerveau</li>
                  </ul>
                </div>
                <div class="bg-red-50 rounded-lg p-4">
                  <h4 class="font-bold text-red-700 mb-2">⚠️ Graisses à limiter :</h4>
                  <ul class="text-sm text-gray-600 space-y-1">
                    <li>• Graisses saturées en excès</li>
                    <li>• Graisses trans industrielles</li>
                    <li>• Fritures répétées</li>
                  </ul>
                </div>
              </div>
              
              <div class="bg-yellow-50 rounded-lg p-4">
                <p class="text-gray-700">
                  <strong>Proportion recommandée :</strong> 30 à 35% de votre apport énergétique total
                </p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-purple-800 mb-4">🍞 Les glucides : ami ou ennemi de votre ligne ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-purple-700 mb-2">⚡ Pourquoi votre corps a besoin de glucides :</h4>
                <p class="text-gray-700">
                  Les glucides sont le carburant préféré de votre organisme. Votre cerveau seul en consomme environ 120g par jour !
                </p>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-green-50 rounded-lg p-4">
                  <h4 class="font-bold text-green-700 mb-2">✅ Glucides complexes à privilégier :</h4>
                  <ul class="text-sm text-gray-600 space-y-1">
                    <li>• Céréales complètes (avoine, quinoa)</li>
                    <li>• Légumineuses (lentilles, haricots)</li>
                    <li>• Légumes riches en amidon</li>
                  </ul>
                  <p class="text-xs text-green-600 mt-2">→ Énergie durable + fibres</p>
                </div>
                <div class="bg-orange-50 rounded-lg p-4">
                  <h4 class="font-bold text-orange-700 mb-2">⚠️ Glucides simples (modération) :</h4>
                  <ul class="text-sm text-gray-600 space-y-1">
                    <li>• Sucre blanc, bonbons</li>
                    <li>• Pâtisseries industrielles</li>
                    <li>• Boissons sucrées</li>
                  </ul>
                  <p class="text-xs text-orange-600 mt-2">→ Pic de glycémie</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-blue-800 mb-4">💊 Vitamines et minéraux : pourquoi sont-ils indispensables ?</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-orange-700 mb-2">🍊 Vitamine C</h4>
                <p class="text-sm text-gray-600 mb-2">Votre bouclier antioxydant</p>
                <p class="text-xs text-gray-500">Sources : Agrumes, kiwi, poivrons</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-yellow-700 mb-2">🌞 Vitamine D</h4>
                <p class="text-sm text-gray-600 mb-2">L'hormone du soleil</p>
                <p class="text-xs text-gray-500">Sources : Soleil, poissons gras</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-green-700 mb-2">⚡ Vitamines B</h4>
                <p class="text-sm text-gray-600 mb-2">Vos alliées énergie</p>
                <p class="text-xs text-gray-500">Sources : Céréales complètes</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-red-700 mb-2">🩸 Fer</h4>
                <p class="text-sm text-gray-600 mb-2">Éviter la fatigue</p>
                <p class="text-xs text-gray-500">Sources : Viandes, épinards</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-blue-700 mb-2">🦴 Calcium</h4>
                <p class="text-sm text-gray-600 mb-2">Bien plus que vos os</p>
                <p class="text-xs text-gray-500">Sources : Laitages, légumes verts</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-purple-700 mb-2">😌 Magnésium</h4>
                <p class="text-sm text-gray-600 mb-2">Anti-stress naturel</p>
                <p class="text-xs text-gray-500">Sources : Noix, chocolat noir</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-8 text-center">
            <h3 class="text-2xl font-bold mb-4">🍽️ Comment composer une assiette parfaitement équilibrée ?</h3>
            
            <div class="bg-white/20 rounded-lg p-6 mb-6">
              <h4 class="text-xl font-bold mb-4">La règle des proportions :</h4>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div class="bg-green-500 rounded-lg p-4">
                  <div class="text-2xl mb-2">🥬</div>
                  <div class="font-bold">1/2 Légumes</div>
                  <div class="text-sm opacity-90">Variés et colorés</div>
                </div>
                <div class="bg-orange-500 rounded-lg p-4">
                  <div class="text-2xl mb-2">🍗</div>
                  <div class="font-bold">1/4 Protéines</div>
                  <div class="text-sm opacity-90">Animales ou végétales</div>
                </div>
                <div class="bg-yellow-500 rounded-lg p-4">
                  <div class="text-2xl mb-2">🍚</div>
                  <div class="font-bold">1/4 Féculents</div>
                  <div class="text-sm opacity-90">Complets de préférence</div>
                </div>
              </div>
            </div>
            
            <div class="bg-white/20 rounded-lg p-4">
              <p class="text-lg font-semibold">
                💡 Astuce : Visez un "arc-en-ciel" dans votre assiette pour maximiser la variété nutritionnelle !
              </p>
            </div>
          </div>
        </div>
      `
    },
    erreurs: {
      title: "Les erreurs nutritionnelles les plus courantes",
      emoji: "⚠️",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Évitez les pièges qui sabotent vos efforts nutritionnels",
      readTime: "12 min de lecture",
      category: "Guide pratique",
      summary: "Identifiez et corrigez les erreurs les plus fréquentes pour optimiser votre alimentation et éviter les pièges nutritionnels.",
      questions: [
        "Quelles sont les erreurs nutritionnelles les plus courantes ?",
        "Vous faites peut-être certaines de ces erreurs sans le savoir. Découvrons ensemble comment les éviter.",
        "Les régimes restrictifs : pourquoi sont-ils contre-productifs ?",
        "Comment personnaliser votre alimentation selon vos besoins uniques ?"
      ],
      content: `
        <div class="space-y-8">
          <div class="bg-gradient-to-r from-red-100 to-orange-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-red-800 mb-4">🚫 Les régimes restrictifs : pourquoi sont-ils contre-productifs ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-gray-700 mb-4">
                  Vous avez déjà essayé un régime drastique ? Ces approches créent souvent plus de problèmes qu'elles n'en résolvent.
                </p>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div class="bg-red-50 rounded-lg p-4 text-center">
                    <div class="text-2xl mb-2">💔</div>
                    <h4 class="font-bold text-red-700 mb-2">Carences nutritionnelles</h4>
                    <p class="text-sm text-gray-600">Privation de nutriments essentiels</p>
                  </div>
                  <div class="bg-orange-50 rounded-lg p-4 text-center">
                    <div class="text-2xl mb-2">🔄</div>
                    <h4 class="font-bold text-orange-700 mb-2">Effet yo-yo</h4>
                    <p class="text-sm text-gray-600">Reprise du poids perdu</p>
                  </div>
                  <div class="bg-yellow-50 rounded-lg p-4 text-center">
                    <div class="text-2xl mb-2">😰</div>
                    <h4 class="font-bold text-yellow-700 mb-2">Troubles alimentaires</h4>
                    <p class="text-sm text-gray-600">Relation malsaine à la nourriture</p>
                  </div>
                </div>
              </div>
              
              <div class="bg-green-50 rounded-lg p-4">
                <h4 class="font-bold text-green-700 mb-2">✅ L'alternative saine :</h4>
                <p class="text-gray-700">Une approche progressive et durable est toujours préférable. Vos changements doivent pouvoir être maintenus à vie !</p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-blue-800 mb-4">💧 Buvez-vous suffisamment d'eau ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-gray-700 mb-4">
                  L'hydratation est souvent négligée, pourtant elle est cruciale pour tous vos processus physiologiques.
                </p>
                <div class="bg-blue-50 rounded-lg p-4">
                  <h4 class="font-bold text-blue-700 mb-2">⚡ Impact de la déshydratation :</h4>
                  <ul class="list-disc list-inside text-gray-600 space-y-1">
                    <li>Diminution des performances physiques</li>
                    <li>Baisse de concentration mentale</li>
                    <li>Fatigue et maux de tête</li>
                    <li>Ralentissement du métabolisme</li>
                  </ul>
                </div>
              </div>
              
              <div class="bg-cyan-50 rounded-lg p-4">
                <h4 class="font-bold text-cyan-700 mb-2">🎯 Objectif hydratation :</h4>
                <p class="text-gray-700">
                  <strong>1,5 à 2 litres d'eau par jour</strong><br>
                  <em>Plus si vous êtes actif ou par temps chaud</em>
                </p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-purple-800 mb-4">📅 Planifiez-vous vos repas ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-gray-700 mb-4">
                  Le manque d'organisation conduit souvent à des choix alimentaires impulsifs et moins nutritifs.
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="bg-red-50 rounded-lg p-4">
                    <h4 class="font-bold text-red-700 mb-2">❌ Sans planification :</h4>
                    <ul class="text-sm text-gray-600 space-y-1">
                      <li>• Choix alimentaires impulsifs</li>
                      <li>• Grignotages non contrôlés</li>
                      <li>• Recours à la restauration rapide</li>
                      <li>• Stress lié aux repas</li>
                    </ul>
                  </div>
                  <div class="bg-green-50 rounded-lg p-4">
                    <h4 class="font-bold text-green-700 mb-2">✅ Avec planification :</h4>
                    <ul class="text-sm text-gray-600 space-y-1">
                      <li>• Alimentation plus équilibrée</li>
                      <li>• Gain de temps au quotidien</li>
                      <li>• Économies financières</li>
                      <li>• Moins de stress</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-green-100 to-teal-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-green-800 mb-4">🧠 Comment personnaliser votre alimentation ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-gray-700 mb-4">
                  Vous vous demandez s'il existe une alimentation "parfaite" pour tous ? <strong>La réponse est non !</strong> Chaque personne est unique.
                </p>
                
                <h4 class="font-bold text-green-700 mb-3">Comment apprendre à écouter votre corps ?</h4>
                <p class="text-gray-700 mb-4">Votre organisme vous envoie constamment des signaux. Apprenez à reconnaître :</p>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="bg-green-50 rounded-lg p-4">
                    <h5 class="font-semibold text-green-700 mb-2">🎯 Signaux à observer :</h5>
                    <ul class="text-sm text-gray-600 space-y-1">
                      <li>• Vos sensations de faim et de satiété</li>
                      <li>• Les aliments qui vous donnent de l'énergie</li>
                      <li>• Ceux qui vous causent des inconforts</li>
                      <li>• Vos rythmes alimentaires naturels</li>
                    </ul>
                  </div>
                  <div class="bg-blue-50 rounded-lg p-4">
                    <h5 class="font-semibold text-blue-700 mb-2">😊 Le plaisir : allié ou ennemi ?</h5>
                    <p class="text-sm text-gray-600">
                      Contrairement aux idées reçues, le plaisir est un allié précieux ! Une alimentation équilibrée doit rester source de plaisir et de convivialité. C'est la clé d'une adhésion à long terme.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-orange-800 mb-4">💊 Quand envisager une supplémentation ?</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-gray-700 mb-4">
                  Malgré tous vos efforts pour manger équilibré, vous vous demandez si vous avez besoin de compléments alimentaires ?
                </p>
                
                <h4 class="font-bold text-orange-700 mb-3">Dans quelles situations peuvent-ils être utiles ?</h4>
                <div class="bg-orange-50 rounded-lg p-4 mb-4">
                  <p class="text-gray-700 mb-3">En certaines circonstances, ils peuvent justifier un apport complémentaire :</p>
                  <ul class="list-disc list-inside text-gray-600 space-y-1">
                    <li>Périodes de stress intense ou de fatigue chronique</li>
                    <li>Régimes alimentaires spécifiques (végétalisme, intolérances)</li>
                    <li>Besoins augmentés (grossesse, allaitement, croissance, sport intensif)</li>
                    <li>Carences avérées diagnostiquées par un professionnel de santé</li>
                    <li>Difficultés d'absorption liées à certaines pathologies</li>
                  </ul>
                </div>
                
                <div class="bg-yellow-50 rounded-lg p-4">
                  <h4 class="font-bold text-yellow-700 mb-2">🎯 Comment bien choisir ses compléments ?</h4>
                  <p class="text-gray-700">
                    Si vous envisagez une supplémentation, privilégiez toujours l'accompagnement par un professionnel de santé. Tous les compléments ne se valent pas, et un bilan personnalisé vous permettra de cibler précisément vos besoins.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl p-6">
            <h3 class="text-xl font-bold text-pink-800 mb-4">❓ Vos questions les plus fréquentes</h3>
            
            <div class="space-y-4">
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-pink-700 mb-2">"Est-il possible d'avoir une alimentation équilibrée avec un budget serré ?"</h4>
                <p class="text-gray-700 mb-4">
                  <strong>Absolument !</strong> Les légumineuses, les œufs, les légumes de saison et les céréales complètes font partie des aliments les plus nutritifs et les plus économiques.
                </p>
              </div>
              
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-purple-700 mb-2">"Comment concilier vie sociale et alimentation équilibrée ?"</h4>
                <p class="text-gray-700 mb-4">
                  L'équilibre se fait sur la durée, pas sur un repas. Accordez-vous de la souplesse lors des sorties et compensez par des choix plus sains au quotidien.
                </p>
              </div>
              
              <div class="bg-white rounded-lg p-4">
                <h4 class="font-bold text-indigo-700 mb-2">"Faut-il compter les calories ?"</h4>
                <p class="text-gray-700">
                  Pas nécessairement ! Se concentrer sur la qualité des aliments et écouter ses sensations de faim et de satiété est souvent plus efficace et durable.
                </p>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-8 text-center">
            <h3 class="text-2xl font-bold mb-4">🌟 Votre parcours vers l'équilibre nutritionnel</h3>
            
            <div class="bg-white/20 rounded-lg p-6 mb-6">
              <p class="text-lg mb-4">
                Adopter une alimentation équilibrée n'est pas une destination, c'est un voyage. Chaque petit changement positif compte et contribue à améliorer votre santé et votre bien-être.
              </p>
              <p class="text-base opacity-90">
                Rappelez-vous que l'équilibre nutritionnel s'inscrit dans une approche globale incluant l'activité physique, la gestion du stress et un sommeil de qualité.
              </p>
            </div>
            
            <div class="bg-white/20 rounded-lg p-4">
              <p class="text-xl font-semibold">
                💚 Soyez patient et bienveillant envers vous-même : les habitudes durables se construisent progressivement.
              </p>
            </div>
            
            <div class="mt-6">
              <p class="text-lg font-bold">
                🚀 Êtes-vous prêt à franchir le premier pas vers une alimentation qui vous ressemble et qui nourrit véritablement votre santé ?
              </p>
            </div>
          </div>
        </div>
      `
    }
  };

  const openModal = (modalKey) => {
    setActiveModal(modalKey);
    // Reset des questions visibles quand on ouvre le modal
    setVisibleQuestions([]);
    // Animation progressive des questions
    setTimeout(() => {
      articlesData[modalKey].questions.forEach((_, index) => {
        setTimeout(() => {
          setVisibleQuestions(prev => [...prev, index]);
        }, index * 800);
      });
    }, 500);
  };

  const closeModal = () => {
    setActiveModal(null);
    setVisibleQuestions([]);
  };

  useEffect(() => {
    const fetchNutritionVideos = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        const response = await fetch(`${API_URL}/api/videos?category=nutrition`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : ''
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setNutritionVideos(data);
          setError(null);
        } else {
          throw new Error('Échec de récupération des vidéos nutrition');
        }
      } catch (err) {
        console.error('Erreur lors du chargement des vidéos nutrition:', err);
        setError('Impossible de charger les vidéos nutrition.');
        setNutritionVideos([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNutritionVideos();
  }, [isPremiumUser]);

  const filteredVideos = nutritionVideos.filter(video =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    video.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const nutritionSchema = {
    "@context": "https://schema.org",
    "@type": "Nutritionist",
    "name": "Céline",
    "description": "Nutritionniste à Pornic depuis 18 ans, spécialisée dans l'accompagnement bienveillant",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pornic",
      "postalCode": "44210",
      "addressCountry": "FR"
    },
    "areaServed": "Loire-Atlantique",
    "speciality": ["Nutrition bien-être", "Perte de poids", "Smoothies", "Super-aliments"],
    "url": "https://votre-site.com/nutrition"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      <SEOHead
        title="Nutrition Bienveillante | Céline Nutritionniste Pornic - Smoothies & Bien-être"
        description="🥗 Nutritionniste Pornic depuis 18 ans. Perdez du poids avec plaisir ! Smoothies colorés, super-aliments, coaching nutrition bienveillant. Transformation sans frustration."
        keywords="nutritionniste pornic, perte poids pornic, smoothies aloe vera, coaching nutrition 44210, bien-être loire-atlantique, super-aliments"
        ogImage="https://votre-site.com/images/nutrition-celine.jpg"
        canonicalUrl="https://votre-site.com/nutrition"
        schema={nutritionSchema}
      />
      
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-500 via-orange-500 to-pink-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4">🥗</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Nutritionniste Pornic | Céline - Nutrition avec Plaisir et Bienveillance
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                Transformez votre relation à l'alimentation sans frustration ni culpabilité ! 🌈
              </p>
              
              {/* 🔥 CONTENU ENRICHI AVEC MOTS-CLÉS */}
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <p className="text-base md:text-lg leading-relaxed">
                  Nutritionniste à <strong>Pornic depuis 18 ans</strong>, j'accompagne les <strong>gourmands bienveillants</strong> dans leur transformation ! 
                  Découvrez mes <em>smoothies colorés</em>, <em>super-aliments énergisants</em> et techniques de <em>manifestation</em> pour bien manger avec le sourire ! 🌟
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs - Style harmonisé */}
     <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-cream-50 to-vanilla-100 rounded-2xl shadow-xl p-2 border border-cream-100">
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setActiveTab('videos')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'videos'
                    ? 'bg-gradient-to-r from-green-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🎥 Mes Vidéos Nutrition
              </button>
              <button
                onClick={() => setActiveTab('approach')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'approach'
                    ? 'bg-gradient-to-r from-green-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🍎 Mon Approche
              </button>
              <button
                onClick={() => setActiveTab('articles')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'articles'
                    ? 'bg-gradient-to-r from-green-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                📚 Articles
              </button>
              <button
                onClick={() => setActiveTab('tips')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'tips'
                    ? 'bg-gradient-to-r from-green-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                💡 Mes Conseils
              </button>
              <button
                onClick={() => setActiveTab('superfoods')}
                className={`py-3 px-6 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'superfoods'
                    ? 'bg-gradient-to-r from-green-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                ⭐ Super-aliments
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
                    <div className="text-5xl mb-4">👩‍⚕️</div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      18 ans d'expérience à votre service !
                    </h2>
                  </div>
                  <div className="space-y-4 text-gray-700">
                    <p className="text-lg">
                      Nutritionniste passionnée depuis des années, j'accompagne les personnes qui veulent retrouver le <strong>plaisir de bien manger</strong> !
                    </p>
                    <div className="bg-gradient-to-r from-green-100 to-orange-100 rounded-2xl p-4">
                      <p className="font-semibold italic text-center">
                        Finies les contraintes ! Place aux smoothies colorés, aux super-aliments énergisants et aux recettes qui donnent le sourire ! 😊
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">🎯</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Objectifs réalistes</h3>
                    <p className="text-gray-600 text-sm">Perdre/prendre du poids avec plaisir</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">🏃‍♀️</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Sport & nutrition</h3>
                    <p className="text-gray-600 text-sm">Optimiser vos performances</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">🌈</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Smoothies magiques</h3>
                    <p className="text-gray-600 text-sm">Ma spécialité colorée !</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 text-center transform hover:scale-105 transition duration-300">
                    <div className="text-4xl mb-4">💚</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Bien-être global</h3>
                    <p className="text-gray-600 text-sm">Corps et mental au top</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Barre de recherche - Style harmonisé */}
            <div className="bg-gradient-to-br from-mint-50 to-sage-100 rounded-3xl shadow-xl p-8 border border-mint-100">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Rechercher une vidéo nutrition..."
                    className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Link 
                  to="/formations" 
                  className="bg-gradient-to-r from-green-500 to-orange-500 hover:from-green-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  🎓 Formations Nutrition
                </Link>
              </div>
            </div>

            {/* Vidéos */}
            <div className="bg-gradient-to-br from-lavender-50 to-violet-100 rounded-3xl shadow-xl p-8 border border-lavender-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                📚 Toutes mes vidéos nutrition {filteredVideos.length > 0 && `(${filteredVideos.length})`}
              </h2>
              
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Chargement des vidéos...</p>
                </div>
              ) : error ? (
                <div className="text-center py-12 bg-red-50 rounded-2xl">
                  <p className="text-red-600">{error}</p>
                </div>
              ) : filteredVideos.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                  <p className="text-gray-600">
                    {searchTerm ? 'Aucune vidéo trouvée pour cette recherche.' : 'Aucune vidéo nutrition disponible pour le moment.'}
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

        {/* Onglet Mon Approche */}
        {activeTab === 'approach' && (
          <div className="space-y-12">
            {/* Ma philosophie - Style harmonisé */}
            <div className="bg-gradient-to-br from-sky-50 to-azure-100 rounded-3xl shadow-xl p-8 border border-sky-100">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">💫</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  MA PHILOSOPHIE NUTRITION
                </h2>
              </div>
              <div className="max-w-4xl mx-auto space-y-6">
                <p className="text-xl leading-relaxed text-gray-700 text-center">
                  Depuis 18 ans, j'accompagne les personnes dans leur relation avec la nourriture. Mon approche ? <strong>Fun, bienveillante, efficace !</strong>
                </p>
                <div className="bg-gradient-to-r from-green-100 to-orange-100 rounded-3xl p-8">
                  <p className="text-lg italic text-center text-gray-800">
                    J'en avais marre de voir les mots "nutrition" et "contrainte" dans la même phrase ! Ici, on transforme tout ça en <em>plaisir</em> !
                  </p>
                </div>
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-6 text-center">
                  <p className="text-xl font-semibold text-white">
                    🌟 Ma mission : Vous faire retrouver le plaisir de bien manger, sans culpabilité, sans frustration, avec plein de couleurs et de sourires !
                  </p>
                </div>
              </div>
            </div>

            {/* Mes spécialités - Style harmonisé */}
            <div className="bg-gradient-to-br from-orange-50 to-peach-100 rounded-3xl shadow-xl p-8 border border-orange-100">
              <div className="text-center mb-16">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  MES SPÉCIALITÉS
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4">⚖️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">PERTE DE POIDS SANS FRUSTRATION</h3>
                  <p className="text-gray-600">Perdre quelques kilos sans perdre la joie de vivre ! On garde le plaisir, on enlève les kilos en trop.</p>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4">💪</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">PRISE DE POIDS EN DOUCEUR</h3>
                  <p className="text-gray-600">Prendre du poids quand le corps en a besoin, avec bienveillance et sans se forcer.</p>
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4">🏃‍♀️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">NUTRITION SPORTIVE</h3>
                  <p className="text-gray-600">Optimiser sa nutrition pour se sentir au top et booster la récupération sportive !</p>
                </div>
                <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4">🍎</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">RÉÉQUILIBRAGE ALIMENTAIRE</h3>
                  <p className="text-gray-600">Apprendre à mieux manger (spoiler : ça peut être délicieux ET bon pour la santé !)</p>
                </div>
                <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4">🌈</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">SMOOTHIES ARC-EN-CIEL</h3>
                  <p className="text-gray-600">Ma spécialité ! Des smoothies colorés qui font du bien aux yeux ET au ventre.</p>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4">🌿</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">COMPLÉMENTS NATURELS</h3>
                  <p className="text-gray-600">Aloe vera, super-aliments... Mon quotidien pour être en forme dedans comme dehors !</p>
                </div>
              </div>
            </div>

            

            {/* Témoignages de réussite - Style harmonisé */}
            <div className="bg-gradient-to-br from-violet-50 to-lavender-100 rounded-3xl shadow-xl p-8 border border-violet-100">
              <div className="text-center mb-16">
                <div className="text-5xl mb-4">🌟</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  ILS ONT RÉUSSI AVEC MOI
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      L
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Laura, 32 ans</h4>
                      <p className="text-green-600">-8kg en 3 mois</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"Avec Céline, j'ai découvert qu'on peut manger sainement ET se faire plaisir ! Ses smoothies sont devenus mon addiction healthy !"</p>
                </div>
                
                <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      M
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Marc, 45 ans</h4>
                      <p className="text-orange-600">Sportif performant</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"Mes performances ont explosé depuis que j'ai adapté ma nutrition avec Céline. Fini les baisses d'énergie !"</p>
                </div>
                
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      S
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Sarah, 28 ans</h4>
                      <p className="text-pink-600">+5kg sainement</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"J'avais du mal à prendre du poids. Grâce à Céline, j'ai retrouvé un corps qui me plaît, naturellement !"</p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      T
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Thomas, 38 ans</h4>
                      <p className="text-blue-600">Énergie retrouvée</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"Plus de coups de fatigue ! L'approche de Céline m'a redonné une énergie que je n'avais plus depuis des années."</p>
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
                      MES ARTICLES NUTRITION
                    </h2>
                    <p className="text-xl text-gray-600">Des guides complets pour maîtriser votre alimentation</p>
                  </div>

                  {/* Grille d'articles */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Article Alimentation Équilibrée */}
                    <div 
                      onClick={() => openModal('equilibre')}
                      className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
                    >
                      <div className="text-center mb-6">
                        <div className="text-4xl mb-4 group-hover:animate-bounce">🍎</div>
                        <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                          Fondamentaux
                        </span>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                          Alimentation équilibrée
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                          Tout ce que vous devez savoir
                        </p>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          Le guide complet pour adopter une alimentation vraiment équilibrée et composer des repas qui vous apportent énergie et vitalité.
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          15 min de lecture
                        </span>
                        <span className="text-green-600 font-semibold group-hover:text-green-800">
                          Lire l'article →
                        </span>
                      </div>
                    </div>

                    {/* Nouvel Article Erreurs Nutritionnelles */}
                    <div 
                      onClick={() => openModal('erreurs')}
                      className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
                    >
                      <div className="text-center mb-6">
                        <div className="text-4xl mb-4 group-hover:animate-bounce">⚠️</div>
                        <span className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                          Guide pratique
                        </span>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                          Erreurs nutritionnelles courantes
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                          Évitez les pièges alimentaires
                        </p>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          Identifiez et corrigez les erreurs les plus fréquentes pour optimiser votre alimentation et éviter les pièges nutritionnels.
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          12 min de lecture
                        </span>
                        <span className="text-orange-600 font-semibold group-hover:text-orange-800">
                          Lire l'article →
                        </span>
                      </div>
                    </div>

                    {/* Placeholder pour futurs articles */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg border-2 border-dashed border-gray-300">
                      <div className="text-center">
                        <div className="text-4xl mb-4 opacity-50">🥗</div>
                        <h3 className="text-xl font-bold text-gray-500 mb-2">
                          Superaliments détox
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Article en préparation...
                        </p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg border-2 border-dashed border-gray-300">
                      <div className="text-center">
                        <div className="text-4xl mb-4 opacity-50">🏃‍♀️</div>
                        <h3 className="text-xl font-bold text-gray-500 mb-2">
                          Nutrition sportive
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Bientôt disponible !
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Section informative */}
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-3xl p-8 mt-12">
                    <div className="text-center">
                      <div className="text-4xl mb-4">💡</div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-4">
                        Pourquoi lire mes articles nutrition ?
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="text-center">
                          <div className="text-2xl mb-2">🔬</div>
                          <h4 className="font-bold text-gray-800 mb-2">Basés sur la science</h4>
                          <p className="text-gray-600 text-sm">Informations validées scientifiquement</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-2">🎯</div>
                          <h4 className="font-bold text-gray-800 mb-2">Conseils pratiques</h4>
                          <p className="text-gray-600 text-sm">Applicable dans votre quotidien</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl mb-2">❤️</div>
                          <h4 className="font-bold text-gray-800 mb-2">Approche bienveillante</h4>
                          <p className="text-gray-600 text-sm">Sans culpabilité ni frustration</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

        {/* Onglet Mes Conseils */}
        {activeTab === 'tips' && (
          <div className="space-y-12">
            <div className="bg-gradient-to-br from-mint-50 to-sage-100 rounded-3xl shadow-xl p-8 border border-mint-100">
              <div className="text-center mb-16">
                <div className="text-5xl mb-4">💡</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  MES CONSEILS D'EXPERT
                </h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Conseils pratiques */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🥗</div>
                    <h3 className="text-2xl font-bold text-gray-800">CONSEILS PRATIQUES AU QUOTIDIEN</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <h4 className="font-semibold text-gray-800 mb-2">🌅 Le matin :</h4>
                      <p className="text-gray-600">Commencez par un grand verre d'eau citronnée pour réveiller votre métabolisme !</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <h4 className="font-semibold text-gray-800 mb-2">🥤 Les smoothies :</h4>
                      <p className="text-gray-600">Mélangez toujours légumes + fruits + bonnes graisses (avocat, graines). C'est la clé !</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <h4 className="font-semibold text-gray-800 mb-2">🍽️ Les repas :</h4>
                      <p className="text-gray-600">Pensez couleurs ! Plus votre assiette est colorée, plus elle est nutritive.</p>
                    </div>
                  </div>
                </div>

                {/* Erreurs à éviter */}
                <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl p-8 shadow-lg">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">⚠️</div>
                    <h3 className="text-2xl font-bold text-gray-800">ERREURS À ÉVITER</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <h4 className="font-semibold text-red-600 mb-2">❌ Sauter des repas</h4>
                      <p className="text-gray-600">Votre corps a besoin de régularité. Mieux vaut 3 vrais repas qu'un grignotage constant !</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <h4 className="font-semibold text-red-600 mb-2">❌ Diaboliser les glucides</h4>
                      <p className="text-gray-600">Votre cerveau a besoin de sucre ! Choisissez juste les bons : fruits, légumes racines...</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                      <h4 className="font-semibold text-red-600 mb-2">❌ Oublier les plaisirs</h4>
                      <p className="text-gray-600">Un carré de chocolat noir, c'est permis ! La culpabilité fait plus grossir que le chocolat.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mes recettes coup de coeur */}
            <div className="bg-gradient-to-br from-peach-50 to-coral-100 rounded-3xl shadow-xl p-8 border border-peach-100">
              <div className="text-center mb-16">
                <div className="text-5xl mb-4">🍹</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  MES RECETTES COUP DE CŒUR
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4 text-center">🥭</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Smoothie Tropical Boost</h3>
                  <ul className="text-sm text-gray-600 space-y-1 mb-4">
                    <li>• Mangue + ananas + épinards</li>
                    <li>• Lait de coco + graines de chia</li>
                    <li>• 1 cuillère d'aloe vera</li>
                  </ul>
                  <p className="text-green-600 font-semibold">✨ Effet : Énergie + antioxydants</p>
                </div>

                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4 text-center">🍓</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Bowl Énergisant</h3>
                  <ul className="text-sm text-gray-600 space-y-1 mb-4">
                    <li>• Açaï + myrtilles + fraises</li>
                    <li>• Granola maison + noix</li>
                    <li>• Miel de manuka</li>
                  </ul>
                  <p className="text-purple-600 font-semibold">✨ Effet : Antioxydants puissants</p>
                </div>

                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
                  <div className="text-4xl mb-4 text-center">🥒</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Eau Détox Miracle</h3>
                  <ul className="text-sm text-gray-600 space-y-1 mb-4">
                    <li>• Concombre + citron + menthe</li>
                    <li>• Gingembre frais</li>
                    <li>• Eau filtrée fraîche</li>
                  </ul>
                  <p className="text-blue-600 font-semibold">✨ Effet : Hydratation + détox</p>
                </div>
              </div>
            </div>

            {/* Planning type */}
            <div className="bg-gradient-to-br from-sky-50 to-azure-100 rounded-3xl shadow-xl p-8 border border-sky-100">
              <div className="text-center mb-16">
                <div className="text-5xl mb-4">📅</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  MON PLANNING TYPE BONNE HUMEUR
                </h2>
              </div>
              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-orange-800 mb-4 text-center">🌅 MATIN - Réveil en douceur</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Eau citronnée tiède</li>
                      <li>• Smoothie fruits/légumes</li>
                      <li>• Tartines avocat/graines</li>
                      <li>• Thé vert ou tisane</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-green-800 mb-4 text-center">☀️ MIDI - Énergie au top</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Salade colorée complète</li>
                      <li>• Protéines de qualité</li>
                      <li>• Légumes de saison</li>
                      <li>• Huile d'olive + graines</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-purple-800 mb-4 text-center">🌙 SOIR - Repos mérité</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Soupe de légumes</li>
                      <li>• Poisson/œufs</li>
                      <li>• Légumes vapeur</li>
                      <li>• Tisane relaxante</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-8 mt-8 text-center">
                  <p className="text-xl font-semibold text-white">
                    🎯 L'objectif : se faire plaisir tout en nourrissant son corps avec amour !
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Onglet Super-aliments */}
        {activeTab === 'superfoods' && (
          <div className="space-y-12">
            <div className="bg-gradient-to-br from-lavender-50 to-violet-100 rounded-3xl shadow-xl p-8 border border-lavender-100">
              <div className="text-center mb-16">
                <div className="text-6xl mb-4">⭐</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">MES SUPER-ALIMENTS CHOUCHOUS</h2>
                <p className="text-xl text-gray-600">Les petits miracles de la nature que j'adore utiliser !</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Aloe Vera */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition duration-300">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🌿</div>
                    <h3 className="text-xl font-bold text-gray-800">ALOE VERA</h3>
                    <p className="text-green-600 font-semibold">Mon quotidien bien-être</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span className="text-gray-700"><strong>Bienfaits :</strong> Digestion, hydratation, anti-inflammatoire</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-blue-500 mr-2">🥤</span>
                      <span className="text-gray-700"><strong>Comment :</strong> 1 cuillère dans mes smoothies matinaux</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-purple-500 mr-2">💡</span>
                      <span className="text-gray-700"><strong>Astuce :</strong> Choisir un gel pur à 98% minimum</span>
                    </div>
                  </div>
                </div>

                {/* Spiruline */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition duration-300">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🌊</div>
                    <h3 className="text-xl font-bold text-gray-800">SPIRULINE</h3>
                    <p className="text-blue-600 font-semibold">Le booster d'énergie</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span className="text-gray-700"><strong>Bienfaits :</strong> Protéines complètes, fer, vitamines B</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-blue-500 mr-2">🥤</span>
                      <span className="text-gray-700"><strong>Comment :</strong> 1 cuillère à café dans un jus d'orange</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-purple-500 mr-2">💡</span>
                      <span className="text-gray-700"><strong>Astuce :</strong> Commencer petit pour s'habituer au goût</span>
                    </div>
                  </div>
                </div>

                {/* Graines de Chia */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition duration-300">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🌰</div>
                    <h3 className="text-xl font-bold text-gray-800">GRAINES DE CHIA</h3>
                    <p className="text-purple-600 font-semibold">Les petites bombes nutritives</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span className="text-gray-700"><strong>Bienfaits :</strong> Oméga-3, fibres, satiété</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-blue-500 mr-2">🥤</span>
                      <span className="text-gray-700"><strong>Comment :</strong> Dans les smoothies, yaourts, puddings</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-purple-500 mr-2">💡</span>
                      <span className="text-gray-700"><strong>Astuce :</strong> Les faire tremper 15min pour un effet gélifiant</span>
                    </div>
                  </div>
                </div>

                {/* Goji */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition duration-300">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🔴</div>
                    <h3 className="text-xl font-bold text-gray-800">BAIES DE GOJI</h3>
                    <p className="text-orange-600 font-semibold">L'antioxydant royal</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span className="text-gray-700"><strong>Bienfaits :</strong> Antioxydants, vitamines A et C</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-blue-500 mr-2">🥤</span>
                      <span className="text-gray-700"><strong>Comment :</strong> En snack, dans les bowls, tisanes</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-purple-500 mr-2">💡</span>
                      <span className="text-gray-700"><strong>Astuce :</strong> 20-30g par jour maximum</span>
                    </div>
                  </div>
                </div>

                {/* Curcuma */}
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition duration-300">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">✨</div>
                    <h3 className="text-xl font-bold text-gray-800">CURCUMA</h3>
                    <p className="text-yellow-600 font-semibold">L'or de la santé</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span className="text-gray-700"><strong>Bienfaits :</strong> Anti-inflammatoire puissant</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-blue-500 mr-2">🥤</span>
                      <span className="text-gray-700"><strong>Comment :</strong> Golden milk, curry, smoothies</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-purple-500 mr-2">💡</span>
                      <span className="text-gray-700"><strong>Astuce :</strong> Toujours avec du poivre noir (meilleure absorption)</span>
                    </div>
                  </div>
                </div>

                {/* Açaï */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition duration-300">
                  <div className="text-center mb-6">
                    <div className="text-5xl mb-4">🫐</div>
                    <h3 className="text-xl font-bold text-gray-800">AÇAÏ</h3>
                    <p className="text-indigo-600 font-semibold">Le roi des antioxydants</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✅</span>
                      <span className="text-gray-700"><strong>Bienfaits :</strong> Antioxydants, énergie, beauté de la peau</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-blue-500 mr-2">🥤</span>
                      <span className="text-gray-700"><strong>Comment :</strong> Smoothie bowls, jus, poudre</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-purple-500 mr-2">💡</span>
                      <span className="text-gray-700"><strong>Astuce :</strong> Parfait après le sport pour la récupération</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ma routine super-aliments */}
            <div className="bg-gradient-to-br from-orange-50 to-peach-100 rounded-3xl shadow-xl p-8 border border-orange-100">
              <div className="text-center mb-16">
                <div className="text-5xl mb-4">🌟</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  MA ROUTINE SUPER-ALIMENTS
                </h2>
              </div>
              <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-green-100 to-orange-100 rounded-3xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">🌅 Mon smoothie matinal magique</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-3">Ingrédients :</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• 1 banane + 1/2 avocat</li>
                        <li>• 1 poignée d'épinards</li>
                        <li>• 1 cuillère d'aloe vera</li>
                        <li>• 1 cuillère de spiruline</li>
                        <li>• Graines de chia + lait végétal</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-3">Pourquoi ça marche :</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Énergie durable toute la matinée</li>
                        <li>• Tous les nutriments essentiels</li>
                        <li>• Digestion facilitée</li>
                        <li>• Goût délicieux (promis !)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal pour les articles avec animation des questions */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* 🔥 BOUTON FERMER FIXE - Toujours visible */}
            <button 
              onClick={closeModal}
              className="fixed top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition duration-300 border border-gray-200"
              style={{
                position: 'fixed',
                top: '1rem',
                right: '1rem'
              }}
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header du modal */}
            <div className="relative">
              <img 
                src={articlesData[activeModal].image} 
                alt={articlesData[activeModal].title}
                className="w-full h-64 object-cover rounded-t-3xl"
              />
              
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
              {/* Questions animées */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
                  🤔 Les questions que vous vous posez
                </h3>
                <div className="space-y-4">
                  {articlesData[activeModal].questions.map((question, index) => (
                    <div
                      key={index}
                      className={`transform transition-all duration-700 ${
                        visibleQuestions.includes(index)
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-4'
                      }`}
                    >
                      <div className="bg-gradient-to-r from-blue-50 to-green-50 border-l-4 border-blue-500 rounded-lg p-4 shadow-sm">
                        <p className="text-gray-700 font-medium italic">
                          ❓ {question}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Résumé */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <span className="text-2xl mr-2">📋</span>
                  En résumé
                </h3>
                <p className="text-gray-700 leading-relaxed italic text-lg">
                  {articlesData[activeModal].summary}
                </p>
              </div>

              {/* Contenu principal */}
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: articlesData[activeModal].content }}
              />

              {/* Actions */}
              <div className="mt-8 text-center space-y-4">
                <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-6">
                  <p className="text-gray-700 font-semibold text-lg mb-4">
                    💚 Cet article vous a plu ? Partagez-le !
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-300">
                      📘 Facebook
                    </button>
                    <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg transition duration-300">
                      📷 Instagram
                    </button>
                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-300">
                      💬 WhatsApp
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={closeModal}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-2xl transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  Fermer l'article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section Call to Action - Style harmonisé */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl shadow-xl p-8 text-white text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Envie d'aller plus loin dans votre transformation nutrition ?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                Découvrez mes formations exclusives, plans personnalisés et coaching en direct !
              </p>
              
              <Link 
                to="/premium"
                className="inline-block bg-white text-orange-600 font-bold py-4 px-8 rounded-2xl hover:bg-gray-100 transition duration-300 transform hover:scale-105 shadow-lg text-lg"
              >
                🚀 Découvrir Premium
              </Link>
            </div>
          </div>
      </section>
    </div>
  );
};

export default Nutrition;