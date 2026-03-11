const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const migratePremiumFields = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const users = await User.find({});
    console.log(`Found ${users.length} users to migrate`);
    
    for (const user of users) {
      let needsUpdate = false;
      
      // Migrer isPremium vers isPremiumSilver
      if (user.isPremium) {
        user.isPremiumSilver = true;
        user.premiumSilverPurchaseDate = user.createdAt; // Date par défaut
        needsUpdate = true;
        console.log(`Migration isPremium -> isPremiumSilver for ${user.email}`);
      }
      
      // Migrer premiumGold vers isPremiumGold
      if (user.premiumGold) {
        user.isPremiumGold = true;
        user.premiumGoldPurchaseDate = user.premiumGoldPurchaseDate || user.createdAt;
        needsUpdate = true;
        console.log(`Migration premiumGold -> isPremiumGold for ${user.email}`);
      }
      
      // Nettoyer les anciens champs
      user.isPremium = undefined;
      user.premiumGold = undefined;
      
      if (needsUpdate) {
        await user.save();
        console.log(`Migrated user: ${user.email}`);
      }
    }
    
    console.log('Migration completed successfully');
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error during migration:', error);
    process.exit(1);
  }
};

migratePremiumFields();