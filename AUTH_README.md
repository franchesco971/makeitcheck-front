# MakeItBook - Guide de connexion

## ✅ Configuration terminée

L'application est maintenant configurée avec :
- ✅ Authentification via `/api/login_check`
- ✅ Protection automatique de toutes les routes (sauf landing, login, register)
- ✅ Redirection automatique vers `/login` pour les utilisateurs non authentifiés
- ✅ Bouton de déconnexion dans la navigation
- ✅ JWT Token stocké dans localStorage

## 🔐 Identifiants de test

### Compte administrateur
- **Email**: `admin@example.org`
- **Mot de passe**: `admin`
- **Rôles**: ROLE_ADMIN, ROLE_USER

### Comptes utilisateurs existants
Plusieurs utilisateurs de test existent déjà avec :
- **Emails**: Voir la table `user` dans la base de données
- **Mot de passe**: `password` (pour tous les utilisateurs de test)
- **Rôles**: ROLE_USER

## 🚀 Démarrer l'application

```bash
# Démarrer tous les services
docker-compose up -d

# Vérifier l'état des conteneurs
docker ps

# Voir les logs
docker logs makeitbook-front -f
docker logs makeitbook-back -f
```

## 📍 URLs

- **Frontend (Next.js)**: http://localhost:12804
- **Page de connexion**: http://localhost:12804/login
- **Backend API**: http://localhost:12800/api
- **phpMyAdmin**: http://localhost:12180
- **MySQL**: localhost:12802

## 🔑 Endpoints d'authentification

### Login via Next.js (recommandé)
```bash
POST http://localhost:12804/api/login_check
Content-Type: application/json

{
  "email": "admin@example.org",
  "password": "admin"
}
```

### Login direct backend
```bash
POST http://localhost:12800/api/login_check
Content-Type: application/json

{
  "email": "admin@example.org",
  "password": "admin"
}
```

**Réponse**:
```json
{
  "token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

## 🛡️ Protection des routes

### Routes publiques (accessibles sans connexion)
- `/` - Landing page
- `/login` - Page de connexion
- `/register` - Page d'inscription

### Routes protégées (nécessitent une connexion)
- `/project/*` - Toutes les routes de projets
- `/contract/*` - Toutes les routes de contrats  
- `/profil` - Page de profil
- Toutes les autres routes non listées ci-dessus

Les utilisateurs non authentifiés sont automatiquement redirigés vers `/login`.

## � Fonctionnement technique

### 1. Service d'authentification
Le fichier `/front/src/services/auth.service.ts` gère :
- Login via `/api/login_check`
- Stockage du token JWT dans localStorage
- Récupération de l'utilisateur courant
- Déconnexion

### 2. Protection des routes
Le composant `/front/src/components/ProtectedRoute.tsx` :
- Vérifie la présence d'un token valide
- Redirige vers `/login` si non authentifié
- Autorise l'accès aux routes publiques

### 3. Navigation
La landing page (`/front/src/components/LandingPage.tsx`) affiche :
- **Si connecté** : Boutons "Mes Projets" et "Déconnexion"
- **Si non connecté** : Boutons "Connexion" et "Rejoignez-nous"

### 4. Rewrite API
Le fichier `next.config.js` configure un rewrite :
- `/api/*` → `http://makeitbook-back/api/*`
- Permet d'appeler l'API backend via le frontend
- Évite les problèmes CORS

## 🔧 Vérifier les utilisateurs dans la base

```bash
# Se connecter au conteneur backend
docker exec -it makeitbook-back bash

# Lister les utilisateurs
php bin/console doctrine:query:sql "SELECT id, email, roles FROM user"

# Ou via phpMyAdmin
# Accéder à http://localhost:12180
# Serveur: mysql
# Utilisateur: mib
# Mot de passe: mib_password
```

## � Dépannage

### L'API ne répond pas
```bash
# Vérifier que le backend est démarré
docker ps | grep makeitbook-back

# Redémarrer le backend si nécessaire
docker-compose restart makeitbook-back

# Vérifier les logs
docker logs makeitbook-back
```

### Erreur de connexion
- Vérifier que l'email et le mot de passe sont corrects
- Vérifier que l'utilisateur existe dans la base
- Vérifier les logs du backend pour voir les erreurs JWT

### Routes non protégées
- Vérifier que `ProtectedRoute` est bien dans le layout
- Vérifier que le token est stocké dans localStorage
- Ouvrir la console du navigateur et vérifier les erreurs

## 📚 Fichiers modifiés

- ✅ `/front/src/services/auth.service.ts` - Endpoint changé pour `/api/login_check`
- ✅ `/front/src/components/ProtectedRoute.tsx` - Protection côté client
- ✅ `/front/src/middleware.ts` - Middleware Next.js (créé)
- ✅ `/front/src/app/layout.tsx` - Intégration de ProtectedRoute
- ✅ `/front/src/app/login/page.tsx` - Page de login modernisée
- ✅ `/front/src/app/login/login.css` - Styles de la page de login
- ✅ `/front/src/components/LandingPage.tsx` - Boutons de connexion/déconnexion
- ✅ `/front/next.config.js` - Rewrite pour l'API

