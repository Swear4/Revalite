const nodemailer = require('nodemailer');

// Configuration du transporteur email
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
// Envoyer un email de réinitialisation
const sendPasswordResetEmail = async (to, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;
  
  const mailOptions = {
    from: `"Rêv'alité" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: '🔐 Réinitialisation de votre mot de passe',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 15px;">
        <div style="background: white; padding: 30px; border-radius: 15px; text-align: center;">
          <h1 style="color: #333; margin-bottom: 20px;">🌟 Réinitialisation de mot de passe</h1>
          
          <p style="color: #666; font-size: 16px; margin-bottom: 25px;">
            Bonjour ! Vous avez demandé à réinitialiser votre mot de passe sur Rêv'alité.
          </p>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 25px 0;">
            <p style="color: #333; margin: 0;">
              Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe :
            </p>
          </div>
          
          <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(45deg, #667eea, #764ba2); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; margin: 20px 0; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);">
            🔑 Réinitialiser mon mot de passe
          </a>
          
          <p style="color: #999; font-size: 14px; margin-top: 25px;">
            Ce lien expire dans 1 heure. Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.
          </p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;">
          
          <p style="color: #666; font-size: 12px;">
            L'équipe Rêv'alité 💜<br>
            Votre parcours bien-être commence ici !
          </p>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email de réinitialisation envoyé à:', to);
    return true;
  } catch (error) {
    console.error('Erreur envoi email:', error);
    return false;
  }
};

// Envoyer un email de confirmation de changement
const sendPasswordChangeConfirmation = async (to, username) => {
  const mailOptions = {
    from: `"Rêv'alité" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: '✅ Mot de passe modifié avec succès',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); padding: 20px; border-radius: 15px;">
        <div style="background: white; padding: 30px; border-radius: 15px; text-align: center;">
          <h1 style="color: #333; margin-bottom: 20px;">✅ Mot de passe mis à jour</h1>
          
          <p style="color: #666; font-size: 16px; margin-bottom: 25px;">
            Bonjour ${username} ! Votre mot de passe a été modifié avec succès.
          </p>
          
          <div style="background: #e8f5e8; padding: 20px; border-radius: 10px; margin: 25px 0;">
            <p style="color: #2e7d32; margin: 0; font-weight: bold;">
              🔐 Votre compte est maintenant sécurisé avec votre nouveau mot de passe.
            </p>
          </div>
          
          <p style="color: #666; font-size: 14px;">
            Si vous n'êtes pas à l'origine de cette modification, contactez-nous immédiatement.
          </p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;">
          
          <p style="color: #666; font-size: 12px;">
            L'équipe Rêv'alité 💜
          </p>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Erreur envoi confirmation:', error);
    return false;
  }
};

module.exports = {
  sendPasswordResetEmail,
  sendPasswordChangeConfirmation
};