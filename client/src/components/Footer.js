import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-block">
            <h3 className="footer-title">Rêv'alité</h3>
            <p className="footer-text">
              La meilleure plateforme pour les vidéos éducatives et tutoriels.
            </p>
          </div>
          <div className="footer-block">
            <h3 className="footer-title">Liens Rapides</h3>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/premium" className="footer-link">
                  Premium
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  À Propos
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-block">
            <div className="text-center">
            <div className="text-4xl mb-4">💜</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Rêv'alité</h3>
            <p className="text-gray-600 mb-4">
              Votre coach nutrition-bonheur depuis Pornic
            </p>
            <Link 
              to="/contact"
              className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-full hover:from-purple-600 hover:to-pink-600 transition duration-300 transform hover:scale-105"
            >
              💌 Me contacter
            </Link>
          </div>
          </div>
        </div>
        <div className="copyright-section">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} Rêv'alité. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;