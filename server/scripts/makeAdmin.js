const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const makeUserAdmin = async (email) => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connecté à MongoDB');
    
    const user = await User.findOneAndUpdate(
      { email: email },
      { role: 'admin' },
      { new: true }
    );
    
    if (user) {
      console.log(`${email} is now an administrator`);
      console.log(`Role: ${user.role}`);
    } else {
      console.log(`User with email ${email} not found`);
    }
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Erreur:', error);
    process.exit(1);
  }
};

// Remplacez par l'email de votre mère
const emailToPromote = process.argv[2];
makeUserAdmin(emailToPromote);