const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const finalCleanUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const users = await User.find({});
    console.log(`Found ${users.length} users to clean`);
    
    for (const user of users) {
      console.log(`\nCleaning ${user.email}:`);
      console.log(`  Before: isPremium=${user.isPremium}, premiumGold=${user.premiumGold}`);
      console.log(`  Before: isPremiumSilver=${user.isPremiumSilver}, isPremiumGold=${user.isPremiumGold}`);
      
      const updateData = {
        isPremiumSilver: false,
        isPremiumGold: false
      };
      
      // Migration logic based on legacy fields
      if (user.isPremium && user.premiumGold) {
        updateData.isPremiumSilver = true;
        updateData.isPremiumGold = true;
        console.log('  -> VIP (Silver + Gold)');
        
      } else if (user.isPremium) {
        updateData.isPremiumSilver = true;
        console.log('  -> Premium Silver');
        
      } else if (user.premiumGold) {
        updateData.isPremiumGold = true;
        console.log('  -> Premium Gold');
        
      } else {
        console.log('  -> Free');
      }
      
      // Utiliser updateOne pour éviter les validations
      await User.updateOne(
        { _id: user._id },
        {
          $set: updateData,
          $unset: {
            isPremium: "",
            premiumGold: "",
            premiumSilverPurchaseDate: "",
            premiumGoldPurchaseDate: ""
          }
        }
      );
      
      console.log('  Done');
    }
    
    console.log('\nCleanup completed successfully');
    
    // Verification
    console.log('\nVerification after migration:');
    const cleanedUsers = await User.find({});
    for (const user of cleanedUsers) {
      console.log(`${user.email}: Silver=${user.isPremiumSilver}, Gold=${user.isPremiumGold}`);
    }
    
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error during cleanup:', error);
    process.exit(1);
  }
};

finalCleanUsers();