# Guide de Style - MakeItCheck

## Vue d'ensemble

Ce guide définit le système de design de MakeItCheck basé sur Tailwind CSS, assurant une cohérence visuelle à travers toute l'application.

## Palette de Couleurs

### Couleurs Principales

```javascript
primary: {
  DEFAULT: '#00d4ff',  // Cyan principal
  dark: '#00b8e6',     // Cyan foncé
  light: '#33deff',    // Cyan clair
}
```

Utilisations :
- Boutons principaux
- Liens et éléments interactifs
- Icônes et accents
- Effets de focus et hover

### Couleurs Sombres (Backgrounds)

```javascript
dark: {
  DEFAULT: '#0a0e27',  // Bleu très sombre
  light: '#1a1f3a',    // Bleu sombre
  lighter: '#2a2f4a',  // Bleu-gris
}
```

Utilisations :
- Fond principal de l'application
- Cartes et conteneurs
- Header et footer

### Couleurs de Status

- **Succès** : `green-500` (#10b981)
- **Erreur** : `red-500` (#ef4444)
- **Avertissement** : `yellow-500` (#eab308)
- **Info** : `blue-500` (#3b82f6)

## Typographie

### Famille de Polices

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
             'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
             sans-serif;
```

### Hiérarchie des Titres

```jsx
// H1 - Titres principaux
<h1 className="text-4xl md:text-5xl font-bold text-white">

// H2 - Titres de section
<h2 className="text-3xl md:text-4xl font-bold text-white">

// H3 - Sous-titres
<h3 className="text-2xl font-semibold text-white">

// H4 - Titres mineurs
<h4 className="text-xl font-semibold text-gray-200">
```

### Corps de Texte

```jsx
// Texte principal
<p className="text-base text-gray-300">

// Texte secondaire
<p className="text-sm text-gray-400">

// Texte d'aide
<p className="text-xs text-gray-500">
```

## Composants

### Boutons

#### Bouton Principal

```jsx
<button className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark 
  rounded-lg text-dark font-bold shadow-lg shadow-primary/30 
  hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-0.5 
  transition-all duration-300">
  Texte du bouton
</button>
```

#### Bouton Secondaire

```jsx
<button className="px-6 py-3 bg-dark-lighter border-2 border-primary 
  rounded-lg text-white font-semibold 
  hover:bg-primary hover:text-dark 
  transition-all duration-300">
  Texte du bouton
</button>
```

#### Bouton Désactivé

```jsx
<button className="px-6 py-3 bg-gray-600 text-gray-400 rounded-lg 
  cursor-not-allowed opacity-50">
  Texte du bouton
</button>
```

### Formulaires

#### Input de Base

```jsx
<input className="w-full px-4 py-3 bg-dark/50 border border-gray-600 
  rounded-lg text-white placeholder-gray-400 
  focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary 
  transition-all" />
```

#### Input avec Erreur

```jsx
<input className="w-full px-4 py-3 bg-dark/50 border border-red-500 
  rounded-lg text-white placeholder-gray-400 
  focus:outline-none focus:ring-2 focus:ring-red-500/50 
  transition-all" />
```

#### Label

```jsx
<label className="block text-sm font-semibold text-gray-200 mb-2">
  Nom du champ <span className="text-primary">*</span>
</label>
```

#### Select

```jsx
<select className="w-full px-4 py-3 bg-dark/50 border border-gray-600 
  rounded-lg text-white 
  focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary 
  transition-all cursor-pointer">
  <option className="bg-dark-light">Option 1</option>
</select>
```

### Cartes

#### Carte Standard

```jsx
<div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl 
  border border-primary/20 p-8 shadow-2xl">
  {/* Contenu */}
</div>
```

#### Carte Interactive

```jsx
<div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl 
  border border-gray-700 p-6 
  hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 
  transition-all duration-300 cursor-pointer">
  {/* Contenu */}
</div>
```

### Alertes

#### Alerte Succès

```jsx
<div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 
  backdrop-blur-sm">
  <div className="flex items-center gap-2">
    <svg className="w-5 h-5 text-green-400" />
    <p className="text-green-400 text-sm font-medium">Message de succès</p>
  </div>
</div>
```

#### Alerte Erreur

```jsx
<div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 
  backdrop-blur-sm">
  <div className="flex items-center gap-2">
    <svg className="w-5 h-5 text-red-400" />
    <p className="text-red-400 text-sm font-medium">Message d'erreur</p>
  </div>
</div>
```

## Effets et Animations

### Ombres

```jsx
// Ombre subtile
shadow-lg

// Ombre colorée
shadow-lg shadow-primary/30

// Ombre intense au hover
hover:shadow-xl hover:shadow-primary/50
```

### Backdrop Blur

```jsx
// Flou d'arrière-plan
backdrop-blur-sm  // Léger
backdrop-blur-md  // Moyen
backdrop-blur-lg  // Fort
```

### Transitions

```jsx
// Transition standard
transition-all duration-300

// Transition rapide
transition-all duration-150

// Transition lente
transition-all duration-500
```

### Transforms

```jsx
// Légère élévation au hover
hover:-translate-y-0.5

// Élévation importante
hover:-translate-y-1

// Scaling
hover:scale-[1.02]
```

## Gradients

### Gradient de Fond Principal

```jsx
<div className="bg-gradient-to-b from-dark to-dark-light">
```

### Gradient de Bouton

```jsx
<button className="bg-gradient-to-r from-primary to-primary-dark">
```

### Gradient Radial (overlay)

```jsx
<div className="bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1)_0%,transparent_70%)]">
```

## Espacement

### Container

```jsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
```

### Grilles

```jsx
// Grille responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Grille flexible
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
```

### Spacing Scale

- `space-y-2` : 0.5rem (8px)
- `space-y-4` : 1rem (16px)
- `space-y-6` : 1.5rem (24px)
- `space-y-8` : 2rem (32px)
- `space-y-12` : 3rem (48px)

## Responsive Design

### Breakpoints

```javascript
sm: '640px'   // Mobile large
md: '768px'   // Tablette
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
2xl: '1536px' // Extra large
```

### Exemple d'utilisation

```jsx
<div className="p-4 md:p-8 lg:p-12">
  <h1 className="text-2xl md:text-4xl lg:text-5xl">
```

## Icônes

Utiliser des SVG inline avec les classes Tailwind :

```jsx
<svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
  <path fillRule="evenodd" d="..." clipRule="evenodd" />
</svg>
```

### Tailles d'icônes

- `w-4 h-4` : Petite (16px)
- `w-5 h-5` : Moyenne (20px)
- `w-6 h-6` : Grande (24px)
- `w-8 h-8` : Très grande (32px)

## États Interactifs

### Focus

```jsx
focus:outline-none 
focus:ring-2 
focus:ring-primary/50 
focus:border-primary
```

### Hover

```jsx
hover:bg-primary 
hover:text-dark 
hover:shadow-xl
```

### Active

```jsx
active:scale-95
active:shadow-inner
```

### Disabled

```jsx
disabled:opacity-50 
disabled:cursor-not-allowed 
disabled:pointer-events-none
```

## Accessibilité

### Contrastes Recommandés

- Texte blanc sur fond sombre : ✅ WCAG AAA
- Texte primary (#00d4ff) sur fond sombre : ✅ WCAG AA
- Texte gray-400 sur fond sombre : ⚠️ Utiliser pour texte secondaire uniquement

### Labels pour Screen Readers

```jsx
<button aria-label="Fermer le modal">
  <svg aria-hidden="true" />
</button>
```

## Bonnes Pratiques

1. **Utiliser les classes Tailwind** plutôt que du CSS personnalisé
2. **Respecter la palette de couleurs** définie
3. **Maintenir la cohérence** des espacements et tailles
4. **Optimiser les performances** en évitant les classes inutiles
5. **Tester sur mobile** avant de déployer
6. **Utiliser les transitions** pour une UX fluide
7. **Préférer backdrop-blur** pour les effets de verre dépoli
8. **Ajouter des états hover/focus** sur tous les éléments interactifs

## Exemples de Pages

- **Landing Page** : `/src/components/LandingPage.tsx`
- **Formulaire d'inscription** : `/src/app/register/page.tsx`
- **Dashboard** : `/src/app/dashboard/page.tsx`

## Ressources

- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)
- [Tailwind Play (Test en ligne)](https://play.tailwindcss.com/)
