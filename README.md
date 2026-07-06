# Entrepreneuriat Digital — Guide de démarrage

## Architecture
```
entrepreneuriat-digital/
├── src/               ← Frontend React + Vite
├── server/            ← Backend Node.js + Express + JWT + PostgreSQL
├── .env.example       ← Variables frontend
└── README.md
```

---

## 1. Prérequis
- Node.js 18+
- PostgreSQL 14+ installé et démarré

---

## 2. Créer la base de données PostgreSQL
```sql
CREATE DATABASE entrepreneuriat_digital;
```

---

## 3. Configurer et démarrer le backend
```bash
cd server
cp .env.example .env
# Éditez .env avec vos valeurs PostgreSQL et un JWT_SECRET fort
npm install
npm run dev
# → Démarré sur http://localhost:5000
# → Les tables sont créées automatiquement
```

---

## 4. Configurer et démarrer le frontend
```bash
cd ..   # racine du projet
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (déjà configuré)
npm install
npm run dev
# → Démarré sur http://localhost:5173
```

---

## 5. Endpoints API

| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| POST | `/api/auth/register` | Public | Créer un compte |
| POST | `/api/auth/login` | Public | Se connecter |
| GET | `/api/auth/me` | JWT | Profil connecté |
| PUT | `/api/auth/profile` | JWT | Modifier profil |
| PUT | `/api/auth/password` | JWT | Changer mot de passe |
| GET | `/api/health` | Public | Santé du serveur |

---

## 6. Créer un admin
```sql
UPDATE users SET role = 'admin' WHERE email = 'votre@email.com';
```
"# Entrepreneuriat-Digital"  
