const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const fixSubscriptionStatus = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const usersToFix = await User.find({
      $or: [
        { subscriptionStatus: null },
        { subscriptionStatus: { $exists: false } }
      ]
    });
    
    console.log(`Found ${usersToFix.length} users to fix`);
    
    // Corriger chaque utilisateur
    for (const user of usersToFix) {
      // Définir le statut basé sur isPremium
      if (user.isPremium) {
        user.subscriptionStatus = 'active';
      } else {
        user.subscriptionStatus = null; // Maintenant autorisé
      }
      
      await user.save();
      console.log(`Fixed user: ${user.email}`);
    }
    
    console.log('Migration completed successfully');
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error during migration:', error);
    process.exit(1);
  }
};

fixSubscriptionStatus();