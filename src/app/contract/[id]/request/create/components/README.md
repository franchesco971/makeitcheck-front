# Composants - Création de Demandes

## Structure des composants

```
/contract/[id]/request/create/
├── page.tsx                           # Page principale
└── components/
    └── ProviderDetailsModal.tsx       # Modal de détails du prestataire
```

## ProviderDetailsModal

### Description
Composant modal réutilisable qui affiche les informations détaillées d'un prestataire.

### Props

| Prop | Type | Description |
|------|------|-------------|
| `provider` | `Provider` | Objet contenant toutes les informations du prestataire |
| `isOpen` | `boolean` | Contrôle la visibilité de la modal |
| `onClose` | `() => void` | Fonction appelée lors de la fermeture de la modal |
| `onSelect` | `(providerId: number) => void` | Fonction appelée lors de la sélection du prestataire |

### Type Provider

```typescript
interface Provider {
  id: number
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  job: {
    id: number
    label: string
  } | null
  rate: {
    id: number
    hourRate: number
    dayRate: number
  }
  isAvailable: boolean
  availabilityStatus: string
}
```

### Utilisation

```tsx
import ProviderDetailsModal from './components/ProviderDetailsModal'

// Dans votre composant
const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
const [showModal, setShowModal] = useState(false)

// Ouvrir la modal
const openModal = (provider: Provider) => {
  setSelectedProvider(provider)
  setShowModal(true)
}

// Fermer la modal
const closeModal = () => {
  setShowModal(false)
  setSelectedProvider(null)
}

// Gérer la sélection
const handleSelect = (providerId: number) => {
  // Votre logique de sélection
  console.log('Provider sélectionné:', providerId)
}

// Dans le JSX
{selectedProvider && (
  <ProviderDetailsModal
    provider={selectedProvider}
    isOpen={showModal}
    onClose={closeModal}
    onSelect={handleSelect}
  />
)}
```

### Fonctionnalités

1. **Affichage des informations** :
   - Nom complet et métier
   - Statut de disponibilité (avec badge coloré)
   - Coordonnées (email et téléphone cliquables)
   - Tarifs (horaire et journalier)

2. **Interactions** :
   - Clic sur le fond : ferme la modal
   - Bouton X : ferme la modal
   - Bouton "Fermer" : ferme la modal
   - Bouton "Sélectionner ce prestataire" : sélectionne le provider et ferme la modal
   - Email et téléphone sont des liens cliquables

3. **Design** :
   - Modal centrée avec backdrop flou
   - Header sticky qui reste visible lors du scroll
   - Responsive (s'adapte aux petits écrans)
   - Cards colorées selon la disponibilité
   - Gradient sur les tarifs

### Personnalisation

Pour personnaliser le composant, vous pouvez :

1. **Modifier les couleurs** : Changez les classes Tailwind dans le composant
2. **Ajouter des informations** : Ajoutez de nouvelles sections dans le JSX
3. **Changer le comportement** : Modifiez les props et les callbacks

### Exemple de personnalisation

```tsx
// Ajouter une section "Expérience" dans ProviderDetailsModal.tsx

{/* Expérience */}
<div>
  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
    Expérience
  </h3>
  <p className="text-gray-300">{provider.experience || 'Non renseignée'}</p>
</div>
```

## Avantages de cette architecture

### Maintenabilité
- ✅ Code séparé et organisé
- ✅ Composant réutilisable
- ✅ Props typées avec TypeScript
- ✅ Facile à tester

### Réutilisabilité
- ✅ Peut être utilisé dans d'autres pages
- ✅ Props flexibles pour différents cas d'usage
- ✅ Indépendant de la logique métier

### Performance
- ✅ Rendu conditionnel (modal ne s'affiche que si nécessaire)
- ✅ Pas de re-render inutile
- ✅ Optimisation avec React

## Améliorations futures possibles

1. **Accessibilité** :
   - Ajouter les attributs ARIA appropriés
   - Gérer la navigation au clavier (Escape pour fermer, Tab pour naviguer)
   - Focus trap dans la modal

2. **Animations** :
   - Transition d'entrée/sortie avec Framer Motion
   - Animation du backdrop
   - Slide-in effect

3. **Fonctionnalités** :
   - Carrousel de photos/portfolio
   - Section avis et notes
   - Bouton de contact direct
   - Export des informations en PDF

4. **Variantes** :
   - Version compacte
   - Version plein écran sur mobile
   - Mode sombre/clair

## Tests

Pour tester le composant :

```tsx
// Tester l'ouverture
expect(screen.queryByText('Provider Name')).not.toBeInTheDocument()
openModal(mockProvider)
expect(screen.getByText('Provider Name')).toBeInTheDocument()

// Tester la fermeture
fireEvent.click(screen.getByText('Fermer'))
expect(screen.queryByText('Provider Name')).not.toBeInTheDocument()

// Tester la sélection
fireEvent.click(screen.getByText('Sélectionner ce prestataire'))
expect(mockOnSelect).toHaveBeenCalledWith(mockProvider.id)
```
