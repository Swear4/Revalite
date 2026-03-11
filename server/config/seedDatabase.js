const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const Video = require('../models/Video');
const Formation = require('../models/Formation');

const sampleVideos = [
  {
    title: "Les secrets des smoothies détox",
    description: "Découvrez comment préparer des smoothies détox efficaces pour purifier votre organisme et retrouver votre énergie naturelle. Cette vidéo présente 5 recettes faciles et délicieuses.",
    url: "https://www.youtube.com/watch?v=Bv3eLMQCR_4",
    thumbnailUrl: "https://i.ytimg.com/vi/Bv3eLMQCR_4/maxresdefault.jpg",
    tags: ["nutrition", "detox", "smoothies", "recettes"],
    category: "nutrition",
    type: "free",
    views: 348,
    premium: false
  },
  {
    title: "Méditation guidée pour la manifestation",
    description: "Une méditation de 15 minutes pour vous aider à visualiser clairement vos objectifs et activer la loi d'attraction. Idéal pour commencer votre journée avec une intention positive.",
    url: "https://www.youtube.com/watch?v=Bv3eLMQCR_4",
    thumbnailUrl: "https://i.ytimg.com/vi/Bv3eLMQCR_4/maxresdefault.jpg",
    tags: ["manifestation", "meditation", "visualisation", "loi d'attraction"],
    category: "manifestation",
    type: "free",
    views: 512,
    premium: false
  },
  {
    title: "Alimentation intuitive : retrouver la connexion avec son corps",
    description: "Comment se libérer des régimes restrictifs et réapprendre à écouter les signaux de faim et de satiété de votre corps. Une approche bienveillante de la nutrition.",
    url: "https://www.youtube.com/watch?v=9aq2N6NyjyQ&t=1521s",
    thumbnailUrl: "https://i.ytimg.com/vi/9aq2N6NyjyQ/maxresdefault.jpg",
    tags: ["nutrition", "alimentation intuitive", "bien-être"],
    category: "nutrition",
    type: "premium_monthly",
    views: 276,
    premium: true
  },
  {
    title: "Rituel du matin pour attirer l'abondance",
    description: "Un rituel matinal de 10 minutes qui transformera votre journée et vous aidera à attirer l'abondance dans tous les domaines de votre vie.",
    url: "https://www.youtube.com/watch?v=9aq2N6NyjyQ&t=1521s",
    thumbnailUrl: "https://i.ytimg.com/vi/9aq2N6NyjyQ/maxresdefault.jpg",
    tags: ["manifestation", "abondance", "rituel", "matin"],
    category: "manifestation",
    type: "premium_monthly",
    views: 425,
    premium: true
  },
  {
    title: "Les super-aliments pour booster votre énergie",
    description: "Découvrez les 10 super-aliments à intégrer dans votre alimentation quotidienne pour augmenter votre niveau d'énergie naturellement.",
    url: "https://www.youtube.com/watch?v=Bv3eLMQCR_4",
    thumbnailUrl: "https://i.ytimg.com/vi/Bv3eLMQCR_4/maxresdefault.jpg",
    tags: ["nutrition", "super-aliments", "énergie", "alimentation"],
    category: "nutrition",
    type: "free",
    views: 305,
    premium: false
  },
  {
    title: "Vision board digital : guide pas à pas",
    description: "Apprenez à créer un tableau de visualisation digital efficace pour manifester vos rêves. Techniques et conseils pour maximiser son impact.",
    url: "https://www.youtube.com/watch?v=9aq2N6NyjyQ&t=1521s",
    thumbnailUrl: "https://i.ytimg.com/vi/9aq2N6NyjyQ/maxresdefault.jpg",
    tags: ["manifestation", "vision board", "visualisation", "objectifs"],
    category: "manifestation",
    type: "premium_monthly",
    views: 189,
    premium: true
  },
  {
    title: "Préparation de repas équilibrés en 30 minutes",
    description: "Des recettes rapides et nutritives pour préparer une semaine de repas équilibrés en seulement 30 minutes. Idéal pour les personnes pressées qui veulent manger sainement.",
    url: "https://www.youtube.com/watch?v=Bv3eLMQCR_4",
    thumbnailUrl: "https://i.ytimg.com/vi/Bv3eLMQCR_4/maxresdefault.jpg",
    tags: ["nutrition", "meal prep", "recettes", "rapide"],
    category: "nutrition",
    type: "free",
    views: 415,
    premium: false
  },
  {
    title: "Affirmations positives pour transformer votre réalité",
    description: "Une série d'affirmations puissantes à répéter quotidiennement pour reprogrammer votre subconscient et attirer ce que vous désirez dans votre vie.",
    url: "https://www.youtube.com/watch?v=Bv3eLMQCR_4",
    thumbnailUrl: "https://i.ytimg.com/vi/Bv3eLMQCR_4/maxresdefault.jpg",
    tags: ["manifestation", "affirmations", "subconscient", "pensée positive"],
    category: "manifestation",
    type: "free",
    views: 358,
    premium: false
  }
];

const sampleFormations = [
  {
    title: "LE STARTER PARFAIT | Let's Play Pokémon Diamant Étincelant #0",
    description: "Un programme complet pour transformer votre alimentation et retrouver votre énergie en seulement 21 jours. Cette formation inclut des plans de repas, des recettes et des conseils personnalisés.",
    thumbnailUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1335&q=80",
    category: "nutrition",
    price: 97,
    videoCount: 21,
    duration: "7h 30min",
    level: "débutant",
    isPremium: false,
    isSequential: true
  },
  {
    title: "Manifester l'abondance en 30 jours",
    description: "Apprenez à utiliser la loi d'attraction et les techniques de manifestation pour créer l'abondance dans tous les domaines de votre vie. Une formation complète avec exercices pratiques.",
    thumbnailUrl: "https://images.unsplash.com/photo-1513682322455-ea8b2d81d418?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1336&q=80",
    category: "manifestation",
    price: 129,
    videoCount: 30,
    duration: "10h 15min",
    level: "tous niveaux",
    isPremium: false,
    isSequential: true
  },
  {
    title: "Masterclass Nutrition Holistique",
    description: "Une approche complète de la nutrition qui prend en compte non seulement ce que vous mangez, mais aussi comment vous mangez et l'impact de votre alimentation sur votre bien-être global.",
    thumbnailUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "nutrition",
    price: 197,
    videoCount: 15,
    duration: "12h 45min",
    level: "intermédiaire",
    isPremium: true,
    isSequential: false
  },
  {
    title: "Méditations guidées pour la manifestation",
    description: "Une collection de méditations guidées conçues pour vous aider à manifester vos désirs les plus profonds. Des visualisations puissantes pour transformer votre réalité.",
    thumbnailUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1099&q=80",
    category: "manifestation",
    price: 79,
    videoCount: 10,
    duration: "5h 30min",
    level: "débutant",
    isPremium: true,
    isSequential: false
  },
  {
    title: "Let's Play Pokémon Diamant Étincelant",
    description: "Suivez Gotaga dans son aventure à travers la région de Sinnoh dans Pokémon Diamant Étincelant. Une série complète pour les fans de Pokémon et les amateurs de jeux vidéo.",
    thumbnailUrl: "https://i.ytimg.com/vi/wvqEj-qw36Q/maxresdefault.jpg",
    category: "general",
    price: 0,
    videoCount: 5,
    duration: "5h 15min",
    level: "tous niveaux",
    isPremium: false,
    isSequential: true
  }
];
const pokemonEpisodes = [
  {
    title: "LE STARTER PARFAIT | Let's Play Pokémon Diamant Étincelant #0",
    youtubeId: "wvqEj-qw36Q"
  },
  {
    title: "COMMENCE L'AVENTURE ! | Let's Play Pokémon Diamant Étincelant #1",
    youtubeId: "ddiU4JUbaSg"
  },
  {
    title: "PREMIER BADGE | Let's Play Pokémon Diamant Étincelant #2",
    youtubeId: "mFAuwtH4ylI"
  },
  {
    title: "L'AVENTURE CONTINUE | Let's Play Pokémon Diamant Étincelant #3",
    youtubeId: "8j_AGfjA01Q"
  },
  {
    title: "LA SUITE DU VOYAGE | Let's Play Pokémon Diamant Étincelant #4",
    youtubeId: "Dl2SkCOKEhk"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Supprimer les données existantes
    await Video.deleteMany({});
    console.log('Cleared existing videos');
    
    await Formation.deleteMany({});
    console.log('Cleared existing formations');
    
    // Insérer les nouvelles formations
    const insertedFormations = await Formation.insertMany(sampleFormations);
    console.log(`Added ${insertedFormations.length} sample formations`);
    
    // Insérer les nouvelles vidéos individuelles
    const insertedVideos = await Video.insertMany(sampleVideos);
    console.log(`Added ${insertedVideos.length} sample individual videos`);
    
    // Créer des vidéos pour chaque formation
    let formationVideosCount = 0;
    
    // Pour chaque formation
    for (const formation of insertedFormations) {
      if (formation.title === "Let's Play Pokémon Diamant Étincelant") {
        // Utiliser les données spécifiques à Pokémon
        const pokemonVideos = createPokemonVideos(formation._id, pokemonEpisodes, formation.isSequential);
        await Video.insertMany(pokemonVideos);
        formationVideosCount += pokemonVideos.length;
      } else {
        // Pour les autres formations, utiliser la méthode générique
        const videoCount = Math.min(formation.videoCount, 5);
        const formationVideos = await createFormationVideos(
          formation._id, 
          formation.title, 
          formation.category, 
          videoCount, 
          formation.isPremium, 
          formation.isSequential
        );
        formationVideosCount += formationVideos.length;
      }
    }
    
    console.log(`Added ${formationVideosCount} formation videos`);
    
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Fonction pour créer les vidéos de la formation Pokemon
const createPokemonVideos = (formationId, episodes, isSequential) => {
  return episodes.map((episode, index) => ({
    title: episode.title,
    description: `Épisode ${index} de la série Pokémon Diamant Étincelant par Gotaga. Une aventure captivante à travers la région de Sinnoh.`,
    url: `https://www.youtube.com/watch?v=${episode.youtubeId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${episode.youtubeId}/maxresdefault.jpg`,
    tags: ["gaming", "pokemon", "gotaga", "let's play"],
    category: "general",
    type: "formation_paid",
    views: Math.floor(Math.random() * 500) + 100,
    premium: false,
    formation_id: formationId,
    order: index + 1,
    unlock_delay: isSequential ? 12 : 0 // 12 heures si séquentiel
  }));
};

// Fonction générique pour créer des vidéos de formation
const createFormationVideos = async (formationId, formationTitle, category, videoCount, isPremium, isSequential) => {
  const videos = [];
  
  // Ces URLs sont des exemples - en production, vous auriez des URLs uniques pour chaque vidéo
  const sampleUrls = [
    { id: "Bv3eLMQCR_4", title: "Introduction aux concepts" },
    { id: "9aq2N6NyjyQ", title: "Principes fondamentaux" },
    { id: "7SuG4WJRbmU", title: "Techniques avancées" },
    { id: "mT2tSSg7jh0", title: "Mise en pratique" },
    { id: "PZhiOVqr9c0", title: "Conclusion et perspectives" }
  ];
  
  for (let i = 1; i <= videoCount; i++) {
    const urlInfo = sampleUrls[(i - 1) % sampleUrls.length];
    videos.push({
      title: `${formationTitle} - ${i}. ${urlInfo.title}`,
      description: `Module ${i} de la formation "${formationTitle}". ${urlInfo.title} - Apprenez les concepts essentiels étape par étape.`,
      url: `https://www.youtube.com/watch?v=${urlInfo.id}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${urlInfo.id}/maxresdefault.jpg`,
      tags: [category, "formation", `module-${i}`],
      category: category,
      type: "formation_paid",
      views: Math.floor(Math.random() * 100) + 50,
      premium: isPremium,
      formation_id: formationId,
      order: i,
      unlock_delay: isSequential ? 24 : 0 // 24 heures si séquentiel
    });
  }
  
  return await Video.insertMany(videos);
};

seedDatabase();