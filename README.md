# Revalite

Plateforme web que j'ai développée pour une coach en nutrition et développement personnel basée à Pornic. L'idée c'était de lui créer un vrai outil pour lancer son activité en ligne : vidéos, formations payantes, abonnements premium, réservation d'événements — le tout avec un système de paiement intégré.

C'est un projet perso que j'ai construit de zéro, du design de l'interface jusqu'à la gestion des webhooks Stripe. J'ai tout fait seul, frontend et backend.

---

## Fonctionnalités

- **Bibliothèque vidéo** — Vidéos nutrition et développement personnel, avec accès limité selon le niveau d'abonnement (gratuit, Silver, Gold)
- **Abonnements Premium** — 3 niveaux gérés via Stripe Checkout (essai gratuit, mensuel, annuel, lifetime)
- **Formations** — Parcours de vidéos structurés (ex: "21 jours de transformation nutritionnelle"), vendus à l'unité, avec déblocage séquentiel (il faut finir la vidéo précédente pour passer à la suivante)
- **Apéros Visionnaires** — Événements en présentiel le vendredi soir à Pornic, avec réservation et paiement en ligne
- **Panel admin** — Tableau de bord protégé pour gérer les vidéos (YouTube ou upload direct jusqu'à 500 Mo), créer des événements, suivre les réservations et visualiser les revenus (graphiques Chart.js)
- **Comptes utilisateurs** — Inscription, connexion, profil, réinitialisation de mot de passe par email (token sécurisé, expiration 1h)
- **Emails transactionnels** — Templates HTML pour les confirmations de réservation, reset de mot de passe, etc.

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Frontend** | React 18, React Router 6, Tailwind CSS, Chart.js |
| **Backend** | Node.js, Express |
| **Base de données** | MongoDB (Mongoose) |
| **Authentification** | JWT + bcrypt, tokens de réinitialisation (crypto) |
| **Paiements** | Stripe (Checkout, Subscriptions, Connect, Webhooks) |
| **Email** | Nodemailer (SMTP Gmail) |
| **Upload** | Multer (vidéos jusqu'à 500 Mo) |
| **Sécurité** | Helmet, CORS, variables d'environnement |

---

## Structure du projet

```
revalite/
├── client/                  # Frontend React
│   ├── src/
│   │   ├── components/      # Composants réutilisables (Navbar, Footer, VideoCard...)
│   │   ├── context/         # AuthContext (état JWT, vérification premium)
│   │   ├── config/          # Configuration API centralisée
│   │   ├── data/            # Données statiques des formations
│   │   ├── pages/           # Pages (Home, Nutrition, Formations, Admin...)
│   │   ├── __tests__/       # Tests unitaires React
│   │   └── utils/           # Utilitaires
│   └── public/
├── server/                  # API Express
│   ├── config/              # Connexion DB, seeds
│   ├── controllers/         # Logique métier (auth, vidéos, paiements, apéros)
│   ├── middleware/           # Auth JWT, config upload
│   ├── models/              # Schémas Mongoose (User, Video, Formation, Apero...)
│   ├── routes/              # Définition des routes
│   ├── scripts/             # Migrations et utilitaires DB
│   ├── __tests__/           # Tests unitaires serveur
│   └── utils/               # Service email
└── package.json
```

---

## Installation

### Prérequis

- **Node.js** (v18+)
- **MongoDB** en local ou un URI MongoDB Atlas
- **Compte Stripe** (les clés de test suffisent pour le développement)

### Setup

```bash
git clone https://github.com/Swear4/Revalite.git
cd Revalite

# Dépendances serveur
cd server
npm install

# Dépendances client
cd ../client
npm install
```

### Variables d'environnement

Créer un fichier `.env` dans **server/** (voir `server/.env.example` pour le template) :

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/revalite
JWT_SECRET=your_jwt_secret

STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CONNECTED_ACCOUNT_ID=acct_...
PLATFORM_FEE_PERCENT=10

CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:5000

EMAIL_USER=votre_email@gmail.com
EMAIL_PASSWORD=votre_mot_de_passe_app
```

Créer un fichier `.env` dans **client/** :

```env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_...
REACT_APP_API_URL=http://localhost:5000
```

### Lancer l'application

```bash
# Backend (depuis /server)
npm run dev

# Frontend (depuis /client, dans un autre terminal)
npm start
```

Le client tourne sur `http://localhost:3000`, l'API sur `http://localhost:5000`.

### Tests

```bash
# Tests serveur
cd server
npm test

# Tests client
cd client
npm test
```

---

## Choix techniques

- **Webhooks Stripe** pour gérer tous les changements d'état de paiement — le client ne modifie jamais directement le statut d'un achat, c'est le serveur qui réagit aux événements Stripe
- **Stripe Connect** pour splitter les revenus entre la plateforme et la coach, via `application_fee_percent` et `transfer_data`
- **Déblocage séquentiel** dans les formations — chaque vidéo vérifie que la précédente a bien été complétée avant d'être accessible
- **AuthContext** côté React pour centraliser l'état de connexion, la détection du tier premium (`isPremiumSilver`, `isPremiumGold`) et le refresh des données après un achat
- **Accès admin par rôle** — le panel admin est protégé par un middleware qui vérifie le rôle `admin` ou `super_admin` sur le modèle User

---

## Auteur

**Maxence Drouhin**  
Étudiant en génie informatique — Polytechnique Montréal  
[maxence.drouhin7@gmail.com](mailto:maxence.drouhin7@gmail.com)
