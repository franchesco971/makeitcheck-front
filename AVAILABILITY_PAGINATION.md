# Fonctionnalité : Gestion des Disponibilités avec Pagination

## 📋 Vue d'ensemble

Implémentation complète de la gestion des disponibilités utilisateur avec :
- ✅ Affichage limité à 5 disponibilités sur le profil
- ✅ Bouton "Voir toutes les disponibilités"
- ✅ Page dédiée avec pagination (10 items par page)
- ✅ Composants réutilisables et bien décomposés

## 🏗️ Architecture

### Composants créés

#### 1. **Composants UI** (`/src/components/ui/`)
- `Pagination.tsx` - Composant de pagination réutilisable

#### 2. **Composants Features** (`/src/components/features/`)
- `AvailabilityCard.tsx` - Carte d'affichage d'une disponibilité
- `AddAvailabilityForm.tsx` - Formulaire d'ajout de disponibilité

#### 3. **Pages**
- `/profil/[id]/disponibilites/page.tsx` - Page complète avec pagination

### Services modifiés

#### `availability.service.ts`
Ajout de la méthode de pagination :

```typescript
async getAvailabilitiesByUserPaginated(
    userId: number | string,
    page: number = 1,
    itemsPerPage: number = 10
): Promise<{ data: Availability[]; totalItems: number; totalPages: number }>
```

### Composants modifiés

#### `ProfileAvailability.tsx`
- ✅ Utilise `AvailabilityCard` pour l'affichage
- ✅ Utilise `AddAvailabilityForm` pour l'ajout
- ✅ Limite l'affichage à 5 disponibilités
- ✅ Bouton "Voir toutes les disponibilités" si > 5

## 🎯 Utilisation

### Sur le profil utilisateur

```tsx
<ProfileAvailability 
    userId={user.id}
    isEditing={isEditing}
    isOwnProfile={!!isOwnProfile}
    onEditComplete={() => setIsEditing(false)}
/>
```

**Comportement :**
- Affiche maximum 5 disponibilités
- Bouton "Voir tout" si plus de 5 disponibilités
- Formulaire d'ajout en mode édition (propriétaire uniquement)

### Page complète des disponibilités

**URL :** `/profil/[id]/disponibilites`

**Fonctionnalités :**
- Liste paginée (10 items/page)
- Navigation par pages
- Mode édition (propriétaire uniquement)
- Modification/suppression des disponibilités

## 🧩 Composants réutilisables

### Pagination

```tsx
import Pagination from '@/components/ui/Pagination';

<Pagination
    currentPage={currentPage}
    totalPages={totalPages}
    onPageChange={(page) => setCurrentPage(page)}
/>
```

**Fonctionnalités :**
- Affichage intelligent des numéros de page
- Ellipses (...) pour les grandes listes
- Boutons précédent/suivant
- Design responsive

### AvailabilityCard

```tsx
import AvailabilityCard from '@/components/features/AvailabilityCard';

<AvailabilityCard
    availability={availability}
    isEditing={isEditing}
    isOwnProfile={isOwnProfile}
    onUpdateStatus={(avail, status) => handleUpdate(avail, status)}
    onDelete={(id) => handleDelete(id)}
/>
```

**Props :**
- `availability` : Objet de disponibilité
- `isEditing` : Mode édition activé
- `isOwnProfile` : Utilisateur propriétaire
- `onUpdateStatus` : Callback de mise à jour du statut
- `onDelete` : Callback de suppression

### AddAvailabilityForm

```tsx
import AddAvailabilityForm from '@/components/features/AddAvailabilityForm';

<AddAvailabilityForm
    newAvailability={newAvailability}
    onAvailabilityChange={(field, value) => handleChange(field, value)}
    onSubmit={handleSubmit}
    onCancel={handleCancel}
/>
```

## 🎨 Design

### Couleurs des statuts

| Statut | Couleur | Badge |
|--------|---------|-------|
| Disponible | Vert | `bg-green-500/20 text-green-400 border-green-500` |
| Occupé | Rouge | `bg-red-500/20 text-red-400 border-red-500` |
| Peut-être | Orange | `bg-orange-500/20 text-orange-400 border-orange-500` |

### Thème
- Background : `bg-dark` gradient
- Cards : `bg-dark-lighter/50` avec backdrop blur
- Borders : `border-primary/20`
- Buttons : Gradient `from-primary to-primary-dark`

## 📱 Responsive

✅ Grid adaptatif :
- Mobile : 1 colonne
- Desktop : Layout optimisé

✅ Boutons :
- Taille adaptative
- Icônes claires

## 🔐 Permissions

### Lecture
- ✅ Tous les utilisateurs peuvent voir les disponibilités

### Édition/Suppression
- ✅ Uniquement le propriétaire du profil (`isOwnProfile`)
- Boutons d'édition masqués pour les autres

## 🚀 Navigation

```
/profil/[id]
    ↓ Clic "Voir toutes les disponibilités"
/profil/[id]/disponibilites
    ↓ Bouton "Retour au profil"
/profil/[id]
```

## 📊 API

### Endpoints utilisés

```
GET /api/availabilities?user=/api/users/{id}
GET /api/availabilities?user=/api/users/{id}&page={page}&itemsPerPage={items}
POST /api/availabilities
PUT /api/availabilities/{id}
DELETE /api/availabilities/{id}
```

## ✅ Conformité aux conventions

### ✅ Décomposition en composants
- Composants < 150 lignes
- Responsabilité unique
- Props typées TypeScript

### ✅ Organisation des fichiers
```
/components/
  ├── ui/              # Pagination (réutilisable)
  └── features/        # AvailabilityCard, AddAvailabilityForm (métier)
```

### ✅ TypeScript strict
- Interfaces pour toutes les props
- Typage des réponses API
- Pas de `any` non justifié

### ✅ Tailwind CSS
- Pas de CSS inline
- Classes utilitaires
- Thème cohérent

## 🧪 Test

1. **Accéder au profil** : `/profil/1`
2. **Vérifier l'affichage** : Maximum 5 disponibilités
3. **Cliquer "Voir tout"** : Redirection vers `/profil/1/disponibilites`
4. **Tester la pagination** : Naviguer entre les pages
5. **Mode édition** : Modifier/supprimer (si propriétaire)
6. **Ajouter** : Formulaire d'ajout depuis le profil

## 📝 Améliorations futures possibles

- [ ] Filtres (par statut, par date)
- [ ] Tri (date, statut)
- [ ] Export PDF/CSV
- [ ] Synchronisation calendrier
- [ ] Notifications de disponibilité

---

**Implémenté selon les conventions `.github/copilot-instructions.md`**
