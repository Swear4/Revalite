const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const deleteAllUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const userCount = await User.countDocuments();
    console.log(`Found ${userCount} users in database`);
    
    if (userCount === 0) {
      console.log('No users to delete');
      mongoose.connection.close();
      return;
    }
    
    const users = await User.find({}, 'username email role isPremiumSilver isPremiumGold');
    console.log('\nUsers to delete:');
    users.forEach(user => {
      console.log(`  - ${user.username} (${user.email}) - ${user.role} - Silver: ${user.isPremiumSilver}, Gold: ${user.isPremiumGold}`);
    });
    
    console.log('\nDeleting all users...');
    const result = await User.deleteMany({});
    
    console.log(`${result.deletedCount} users deleted successfully`);
    
    const remainingCount = await User.countDocuments();
    console.log(`Remaining users: ${remainingCount}`);
    
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error during deletion:', error);
    process.exit(1);
  }
};

deleteAllUsers();