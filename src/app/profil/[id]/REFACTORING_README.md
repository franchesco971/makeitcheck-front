# Refactorisation de la page de profil

## Vue d'ensemble

La page de profil (`/app/profil/[id]/page.tsx`) a été refactorisée pour améliorer la maintenabilité et l'organisation du code. Le fichier principal est passé de **658 lignes** à environ **320 lignes** en extrayant chaque section dans des composants dédiés.

## Structure des composants

### 📁 `/app/profil/[id]/components/`

#### 1. `ProfileHeader.tsx`
**Responsabilité** : Affichage de l'en-tête du profil avec avatar et boutons d'édition

**Props** :
- `user: User` - Données utilisateur
- `isOwnProfile: boolean` - Indique si c'est le profil de l'utilisateur connecté
- `isEditing: boolean` - Mode édition actif/inactif
- `onEdit: () => void` - Callback pour activer le mode édition
- `onSave: () => void` - Callback pour sauvegarder les modifications
- `onCancel: () => void` - Callback pour annuler l'édition

**Contenu** :
- Avatar avec initiales
- Nom complet, métier, email
- Boutons "Modifier le profil" / "Enregistrer" / "Annuler"

---

#### 2. `ProfileInfo.tsx`
**Responsabilité** : Affichage et édition des informations personnelles

**Props** :
- `user: User` - Données utilisateur
- `jobs: Job[]` - Liste des métiers disponibles
- `isEditing: boolean` - Mode édition actif/inactif
- `errors: { [key: string]: string }` - Erreurs de validation
- `onChange: (e: React.ChangeEvent<...>) => void` - Handler pour les champs de texte
- `onChangeSelect: (name: string, value: string) => void` - Handler pour le select

**Contenu** :
- Prénom, Nom (champs texte)
- Email (champ email)
- Téléphone (champ tel)
- Métier (select avec liste des jobs)
- Description (textarea)

---

#### 3. `ProfileProjects.tsx`
**Responsabilité** : Affichage de la liste des projets de l'utilisateur

**Props** :
- `projects: Project[]` - Liste des projets

**Contenu** :
- Grille de cartes de projets (grid responsive)
- Titre, description, localisation par projet
- Lien vers la page détail du projet

**Note** : Retourne `null` si aucun projet

---

#### 4. `ProfileRates.tsx` ⭐ (Composant le plus complexe)
**Responsabilité** : Gestion complète des tarifs (affichage, édition, ajout)

**Props** :
- `rates: Rate[]` - Liste des tarifs existants
- `benefits: Benefit[]` - Liste de toutes les prestations disponibles
- `isEditing: boolean` - Mode édition actif/inactif
- `isOwnProfile: boolean` - Indique si c'est le profil de l'utilisateur connecté
- `showAddRate: boolean` - Affichage du formulaire d'ajout
- `newRate: Partial<Rate>` - Données du nouveau tarif en cours de création
- `onRateChange: (rateId: string, field, value) => void` - Modification d'un tarif existant
- `onSaveRate: (rateId: string) => void` - Sauvegarde d'un tarif
- `onToggleAddRate: () => void` - Afficher/masquer le formulaire d'ajout
- `onNewRateChange: (field, value) => void` - Modification des champs du nouveau tarif
- `onAddRate: () => void` - Ajout d'un nouveau tarif
- `getAvailableBenefits: () => Benefit[]` - Fonction pour filtrer les prestations non utilisées

**Contenu** :
- Grille de cartes de tarifs existants (orange)
- Édition inline avec bouton ✓
- Formulaire d'ajout de nouveau tarif
- Validation (au moins un tarif requis)

**Comportement** :
- Retourne `null` si pas de tarifs et pas le profil de l'utilisateur
- Affiche un message si aucun tarif et mode édition actif
- Auto-fermeture du formulaire d'ajout après succès

---

#### 5. `ProfileLinks.tsx`
**Responsabilité** : Gestion des liens sociaux (affichage, édition)

**Props** :
- `links: Link[]` - Liste des liens existants
- `socialNetworks: SocialNetwork[]` - Liste des réseaux sociaux disponibles
- `isEditing: boolean` - Mode édition actif/inactif
- `onChangeLink: (id: string, value: string) => void` - Modification d'un lien
- `onSubmitLink: (link: Link) => void` - Sauvegarde d'un lien

**Contenu** :
- Grille de cartes de liens sociaux
- En mode lecture : liens cliquables vers l'extérieur
- En mode édition : inputs avec bouton ✓ de sauvegarde

**Note** : Retourne `null` si aucun lien

---

## Architecture de la page principale (`page.tsx`)

### État (State)
```typescript
- user: User                    // Données utilisateur
- userToPost: object           // Données à envoyer à l'API
- isEditing: boolean           // Mode édition
- jobs: Job[]                  // Liste des métiers
- socialNetworks: SocialNetwork[] // Réseaux sociaux
- benefits: Benefit[]          // Prestations disponibles
- showAddRate: boolean         // Affichage formulaire ajout tarif
- newRate: { benefit?, hourRate, dayRate } // Nouveau tarif en cours
- loading: boolean             // État de chargement
- errors: { [key: string]: string } // Erreurs de validation
```

### Fonctions principales

**Gestion du profil** :
- `changeHandler(e)` - Modification des champs de texte
- `changeHandlerSelect(name, value)` - Modification du select métier
- `updateUser()` - Sauvegarde du profil via API

**Gestion des liens** :
- `changeInputLink(id, value)` - Modification d'un lien
- `handleSubmitLink(link)` - Sauvegarde d'un lien (POST/PUT)

**Gestion des tarifs** :
- `handleRateChange(rateId, field, value)` - Modification d'un tarif existant
- `handleSaveRate(rateId)` - Sauvegarde d'un tarif via API
- `handleNewRateChange(field, value)` - Modification du formulaire nouveau tarif
- `handleAddRate()` - Création d'un nouveau tarif via API
- `getAvailableBenefits()` - Filtre les prestations déjà utilisées

### Cycle de vie
```typescript
useEffect(() => {
    // Chargement initial :
    1. Récupérer le profil utilisateur
    2. Charger la liste des métiers
    3. Charger la liste des prestations
    4. Charger les réseaux sociaux
    5. Mapper les liens aux réseaux sociaux
}, [paramId])
```

---

## Avantages de la refactorisation

### ✅ Maintenabilité
- Chaque composant a une responsabilité unique
- Code plus facile à comprendre et à modifier
- Isolation des bugs

### ✅ Réutilisabilité
- Les composants peuvent être réutilisés ailleurs
- Props clairement définies avec TypeScript

### ✅ Testabilité
- Chaque composant peut être testé individuellement
- Props mockables facilement

### ✅ Performance
- React peut optimiser le re-rendering de chaque composant
- Possibilité d'ajouter React.memo si nécessaire

### ✅ Lisibilité
- Fichier principal réduit de 50% (658 → 320 lignes)
- Structure claire et organisée
- Séparation des préoccupations

---

## Flux de données

```
page.tsx (État centralisé)
    ↓
    ├── ProfileHeader (Présentation + Actions)
    ├── ProfileInfo (Formulaire éditable)
    ├── ProfileProjects (Lecture seule)
    ├── ProfileRates (CRUD complet)
    └── ProfileLinks (Édition inline)
```

**Pattern** : Container/Presentational Components
- `page.tsx` = Container (gestion de l'état et de la logique)
- Components = Presentational (affichage et events)

---

## Fichier de backup

L'ancienne version a été sauvegardée dans `page_old.tsx` pour référence.

---

## Points d'amélioration futurs

### 🔄 Possibles optimisations
1. **React.memo** sur les composants pour éviter les re-renders inutiles
2. **useMemo** pour `getAvailableBenefits`
3. **Custom hooks** pour la logique de gestion des tarifs
4. **Context API** pour partager `isEditing` et `isOwnProfile`
5. **Form library** (React Hook Form) pour la validation
6. **Loading states** individuels par composant

### 🎨 Améliorations UX
1. **Animations** avec Framer Motion
2. **Skeleton loaders** pendant le chargement
3. **Confirmations** avant suppression de tarif/lien
4. **Toast notifications** plus détaillées
5. **Mode sombre/clair** via ThemeProvider

### 🏗️ Architecture
1. **Storybook** pour documenter les composants
2. **Tests unitaires** avec Jest/React Testing Library
3. **Tests E2E** avec Playwright
4. **CI/CD** pour validation automatique

---

## Commandes utiles

```bash
# Lancer le dev server
npm run dev

# Tester la page de profil
# Naviguer vers /profil/[id] dans le navigateur

# Revenir à l'ancienne version si nécessaire
cd front/src/app/profil/[id]/
mv page.tsx page_new.tsx
mv page_old.tsx page.tsx
```

---

## Auteur
Refactorisation effectuée le $(date +%Y-%m-%d) via GitHub Copilot

---

## Notes techniques

### Types importants
```typescript
User: { id, firstName, lastName, email, phoneNumber, job, links, rates, projects, description }
Job: { id, label }
Link: { id, url, socialNetwork }
SocialNetwork: { id, label, links? }
Rate: { id, hourRate, dayRate, benefit, provider? }
Benefit: { id, label }
```

### Services utilisés
- `authService` - Authentification
- `UserService` - CRUD utilisateurs
- `jobService` - Liste des métiers
- `socialNetworksService` - Liste des réseaux sociaux
- `linkService` - CRUD liens
- `rateService` - CRUD tarifs
- `benefitService` - Liste des prestations
- `Utils` - Helpers (getColApiRessourceName)

### API Endpoints (ApiPlatform)
```
GET    /api/users/{id}
PUT    /api/users/{id}
GET    /api/jobs
GET    /api/social_networks
GET    /api/benefits
POST   /api/links
PUT    /api/links/{id}
POST   /api/rates
PUT    /api/rates/{id}
```
