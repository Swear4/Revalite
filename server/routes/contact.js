const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Configuration du transporteur email
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Route pour traiter les messages de contact
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message, contactReason } = req.body;

    // Validation des champs requis
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Nom, email et message sont requis' 
      });
    }

    // Mappage des raisons de contact
    const reasonMap = {
      'general': '🤔 Question générale',
      'coaching': '🥗 Coaching nutrition',
      'manifestation': '✨ Manifestation',
      'apero': '🥂 Apéros visionnaires',
      'formation': '📚 Formations',
      'premium': '⭐ Premium',
      'partnership': '🤝 Partenariat',
      'other': '💌 Autre'
    };

    const reasonLabel = reasonMap[contactReason] || '💌 Non spécifié';

    // Email vers Céline
    const mailToCeline = {
      from: `"Rêv'alité Contact" <${process.env.EMAIL_USER}>`,
      to: 'celineboudsocq17@gmail.com',
      subject: `🌟 Nouveau message de ${name} - ${reasonLabel}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 15px;">
          <div style="background: white; padding: 30px; border-radius: 15px;">
            <h1 style="color: #333; margin-bottom: 20px; text-align: center;">💌 Nouveau message de contact</h1>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Informations du contact :</h3>
              <p><strong>👤 Nom :</strong> ${name}</p>
              <p><strong>📧 Email :</strong> ${email}</p>
              ${phone ? `<p><strong>📱 Téléphone :</strong> ${phone}</p>` : ''}
              <p><strong>🎯 Motif :</strong> ${reasonLabel}</p>
              ${subject ? `<p><strong>💭 Sujet :</strong> ${subject}</p>` : ''}
            </div>
            
            <div style="background: #e3f2fd; padding: 20px; border-radius: 10px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">💌 Message :</h3>
              <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(45deg, #667eea, #764ba2); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">
                📧 Répondre à ${name}
              </a>
            </div>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;">
            <p style="color: #666; font-size: 12px; text-align: center;">
              Message reçu via le formulaire de contact Rêv'alité 💜
            </p>
          </div>
        </div>
      `
    };

    // Email de confirmation à l'expéditeur
    const mailToSender = {
      from: `"Céline - Rêv'alité" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `✅ Message bien reçu, ${name} !`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); padding: 20px; border-radius: 15px;">
          <div style="background: white; padding: 30px; border-radius: 15px; text-align: center;">
            <h1 style="color: #333; margin-bottom: 20px;">🌟 Merci ${name} !</h1>
            
            <p style="color: #666; font-size: 16px; margin-bottom: 25px;">
              Votre message concernant <strong>"${reasonLabel}"</strong> a bien été reçu !
            </p>
            
            <div style="background: #e8f5e8; padding: 20px; border-radius: 10px; margin: 25px 0;">
              <p style="color: #2e7d32; margin: 0; font-weight: bold;">
                💚 Je vous réponds généralement sous 24h !
              </p>
            </div>
            
            <p style="color: #666; margin-bottom: 25px;">
              En attendant, n'hésitez pas à explorer mes contenus :
            </p>
            
            <div style="margin: 20px 0;">
              <a href="${process.env.CLIENT_URL}/nutrition" style="display: inline-block; background: #FF6B6B; color: white; padding: 10px 20px; text-decoration: none; border-radius: 20px; margin: 5px; font-weight: bold;">
                🥗 Nutrition
              </a>
              <a href="${process.env.CLIENT_URL}/manifestation" style="display: inline-block; background: #4ECDC4; color: white; padding: 10px 20px; text-decoration: none; border-radius: 20px; margin: 5px; font-weight: bold;">
                ✨ Manifestation
              </a>
            </div>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;">
            <p style="color: #666; font-size: 12px;">
              À très bientôt,<br>
              Céline - Votre coach bien-être 💜<br>
              Rêv'alité
            </p>
          </div>
        </div>
      `
    };

    // Envoi des emails
    await transporter.sendMail(mailToCeline);
    await transporter.sendMail(mailToSender);

    console.log(`Message de contact reçu de ${name} (${email}) - Motif: ${reasonLabel}`);

    res.status(200).json({
      success: true,
      message: 'Message envoyé avec succès !'
    });

  } catch (error) {
    console.error('Erreur envoi message de contact:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'envoi du message'
    });
  }
});

module.exports = router;