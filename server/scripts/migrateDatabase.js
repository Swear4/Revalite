const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const User = require('../models/User');
const Video = require('../models/Video');

const migrateDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // 1. Mettre à jour les utilisateurs
    console.log('Migrating users...');
    const users = await User.find({});
    
    for (const user of users) {
      // Convertir isPremium en subscriptionType
      if (user.isPremium) {
        user.subscriptionType = 'premium_monthly';
        // Définir une date d'expiration dans 30 jours à partir de maintenant pour les utilisateurs premium
        user.subscriptionEndDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      } else {
        user.subscriptionType = 'free';
      }
      
      // Sauvegarder les modifications
      await user.save();
    }
    console.log(`Migrated ${users.length} users.`);
    
    // 2. Mettre à jour les vidéos
    console.log('Migrating videos...');
    const videos = await Video.find({});
    
    for (const video of videos) {
      // Définir la catégorie en fonction des tags
      if (video.tags.includes('javascript') || video.tags.includes('react') || 
          video.tags.includes('nodejs') || video.tags.includes('mongodb')) {
        video.category = 'general'; // Les vidéos de dev sont maintenant générales
      } else {
        video.category = Math.random() > 0.5 ? 'nutrition' : 'manifestation'; // Assigner aléatoirement
      }
      
      // Définir le type en fonction du statut premium
      if (video.premium) {
        video.type = 'premium_monthly';
      } else {
        video.type = 'free';
      }
      
      // Sauvegarder les modifications
      await video.save();
    }
    console.log(`Migrated ${videos.length} videos.`);
    
    console.log('Database migration completed successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error during migration:', error);
    process.exit(1);
  }
};

migrateDatabase();