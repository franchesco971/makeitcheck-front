# Formulaire d'Inscription - Make it Book

## Description

Ce formulaire d'inscription permet aux nouveaux utilisateurs de créer un compte sur la plateforme MakeItCheck avec un design moderne utilisant Tailwind CSS.

## Design

Le formulaire suit le style de la landing page avec :
- **Fond dégradé sombre** : du #0a0e27 au #1a1f3a
- **Couleur principale** : cyan (#00d4ff)
- **Effets visuels** : backdrop blur, bordures lumineuses, ombres portées
- **Thème cohérent** avec l'identité visuelle de la plateforme

## Fonctionnalités

### Validation des Champs

Le formulaire inclut une validation complète et en temps réel de tous les champs :

#### 1. **Prénom**
- Requis
- Minimum 2 caractères
- Uniquement des lettres (y compris les accents français)

#### 2. **Nom**
- Requis
- Minimum 2 caractères
- Uniquement des lettres (y compris les accents français)

#### 3. **Email**
- Requis
- Format email valide (xxx@xxx.xxx)

#### 4. **Métier**
- Sélection obligatoire depuis une liste dynamique
- Chargée depuis l'API

#### 5. **Mot de passe**
- Requis
- Minimum 8 caractères
- Au moins une lettre minuscule
- Au moins une lettre majuscule
- Au moins un chiffre
- Indicateur visuel de validation en temps réel

#### 6. **Confirmation du mot de passe**
- Requise
- Doit correspondre au mot de passe

### Validation en Temps Réel

- **Validation au blur** : Les champs sont validés lorsque l'utilisateur quitte le champ
- **Validation à la saisie** : Une fois qu'un champ a été touché, la validation se fait en temps réel
- **Indicateurs visuels** : Bordures rouges et messages d'erreur pour les champs invalides
- **Feedback positif** : Indicateurs verts pour les critères du mot de passe respectés

### UX/UI

- **Design moderne** : Interface épurée et professionnelle
- **Responsive** : Adapté aux mobiles, tablettes et ordinateurs
- **Animations** : Transitions fluides et animations d'apparition
- **Feedback utilisateur** : Messages d'erreur clairs et informatifs
- **État de chargement** : Indication visuelle pendant la soumission

### Gestion des Erreurs

- **Erreurs côté client** : Validation avant envoi
- **Erreurs API** : Affichage des erreurs retournées par le serveur
- **Message de succès** : Confirmation avant redirection

## Structure Technique

### Composant Principal
`/front/src/app/register/page.tsx`

### Styles
Le formulaire utilise **Tailwind CSS** avec une configuration personnalisée :

#### Configuration Tailwind (`tailwind.config.js`)
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#00d4ff',
        dark: '#00b8e6',
        light: '#33deff',
      },
      dark: {
        DEFAULT: '#0a0e27',
        light: '#1a1f3a',
        lighter: '#2a2f4a',
      },
    },
  },
}
```

### Dépendances
- Next.js (App Router)
- React Hooks (useState, useEffect)
- Tailwind CSS
- Services : authService, JobService
- Modèles : User, Job

## Utilisation

```typescript
// Le composant est accessible à l'URL : /register
```

### Flow d'inscription

1. L'utilisateur accède à la page `/register`
2. Le formulaire charge la liste des métiers disponibles
3. L'utilisateur remplit tous les champs
4. La validation se fait en temps réel
5. À la soumission :
   - Validation complète du formulaire
   - Envoi des données à l'API
   - Gestion des erreurs éventuelles
   - Redirection vers `/login` en cas de succès

## Validation des Champs

### Fonctions de Validation

```typescript
validateFirstName(value: string): string
validateLastName(value: string): string
validateEmail(value: string): string
validatePassword(value: string): string
validatePasswordConfirmation(value: string): string
```

Chaque fonction retourne :
- Une chaîne vide si la validation réussit
- Un message d'erreur si la validation échoue

### Validation du Formulaire Complet

```typescript
validateForm(): boolean
```

Valide tous les champs et retourne `true` si le formulaire est valide.

## Gestion de l'État

```typescript
// État utilisateur
const [user, setUser] = useState<User>(new User());

// Erreurs de validation
const [errors, setErrors] = useState<ValidationErrors>({});

// État de chargement
const [loading, setLoading] = useState(false);

// Message de succès
const [successMessage, setSuccessMessage] = useState('');

// Liste des métiers
const [jobs, setJobs] = useState<Job[]>([]);

// Champs touchés
const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
```

## Personnalisation

### Modifier les Couleurs

Éditez le fichier `tailwind.config.js` pour personnaliser les couleurs :

```javascript
colors: {
  primary: '#votre-couleur-principale',
  dark: '#votre-couleur-sombre',
}
```

### Modifier les Styles

Le formulaire utilise les classes utilitaires Tailwind. Principales classes personnalisables :
- `bg-gradient-to-b from-dark to-dark-light` : fond dégradé
- `bg-dark-lighter/50 backdrop-blur-sm` : carte avec effet de flou
- `border-primary/20` : bordure avec opacité
- `focus:ring-primary/50` : effet de focus
- `shadow-lg shadow-primary/30` : ombres colorées

### Ajouter des Règles de Validation

Créez une nouvelle fonction de validation et ajoutez-la au switch dans `validateField()`.

### Modifier les Messages d'Erreur

Les messages d'erreur sont définis dans les fonctions de validation individuelles.

## Tests Recommandés

1. Tester tous les champs vides
2. Tester les formats invalides (email, nom avec chiffres)
3. Tester les mots de passe faibles
4. Tester la non-correspondance des mots de passe
5. Tester la soumission avec des données valides
6. Tester la gestion des erreurs API

## Améliorations Futures

- [ ] Ajouter un bouton "Afficher/Masquer le mot de passe"
- [ ] Implémenter un indicateur de force du mot de passe
- [ ] Ajouter la vérification de l'email (code de confirmation)
- [ ] Implémenter Google reCAPTCHA
- [ ] Ajouter l'authentification sociale (Google, Facebook)
- [ ] Sauvegarder le brouillon dans le localStorage
- [ ] Ajouter des tests unitaires
- [ ] Mode clair/sombre (dark mode toggle)

## Technologies Utilisées

- **Next.js 16** : Framework React
- **Tailwind CSS 3** : Framework CSS utilitaire
- **TypeScript** : Typage statique
- **React Hooks** : Gestion de l'état

## Installation de Tailwind CSS

Si vous devez réinstaller Tailwind CSS :

```bash
npm install -D tailwindcss postcss autoprefixer
```

Configuration automatiquement incluse dans :
- `tailwind.config.js`
- `postcss.config.js`
- `src/index.css` (directives @tailwind)

## Support

Pour toute question ou problème, consultez la documentation de l'API backend ou contactez l'équipe de développement.
