# Section d'Administration - MakeItCheck

## 📋 Vue d'ensemble

Section d'administration moderne et scalable, intégrée au design existant du dashboard, accessible uniquement aux utilisateurs avec le rôle `ROLE_ADMIN`.

## 🎯 Fonctionnalités

### 1. Bouton Admin dans le Header
- **Composant**: `DashboardHeader.tsx` (réutilisable)
- Bouton "Administration" avec icône engrenage
- Visible uniquement pour les admins
- Intégré au header existant du dashboard

### 2. Page d'accueil Administration (`/admin`)
- Design cohérent avec le dashboard
- Cartes cliquables avec animations
- Navigation vers Utilisateurs et Demandes
- Section d'informations et navigation rapide

### 3. Gestion des Utilisateurs (`/admin/users`)
- Liste paginée (30 par page)
- Composant `DataTable` réutilisable
- Composant `StatCard` pour les statistiques
- Informations: ID, nom, email, métier, téléphone, statut pro
- Bouton pour voir le profil détaillé

### 4. Gestion des Demandes (`/admin/requests`)
- Liste paginée (30 par page)
- Utilise les mêmes composants réutilisables
- Affichage: ID, contrat, prestataire, statut, dates
- Badges colorés selon le statut

## 🔐 Contrôle d'accès

### Méthodes d'authentification
```typescript
// auth.service.ts
hasRole(role: string): boolean
isAdmin(): boolean
```

### Protection automatique
Toutes les pages admin vérifient le rôle et redirigent si nécessaire.

## 📁 Architecture des composants

```
front/src/
├── components/
│   ├── DashboardHeader.tsx    # Header réutilisable avec bouton admin
│   ├── DataTable.tsx           # Tableau de données générique
│   ├── Pagination.tsx          # Composant de pagination
│   └── StatCard.tsx            # Carte de statistique
├── app/
│   ├── dashboard/
│   │   ├── page.tsx            # Utilise DashboardHeader
│   │   └── dashboard.css       # Styles partagés
│   └── admin/
│       ├── page.tsx            # Page d'accueil admin
│       ├── admin.css           # Styles spécifiques admin
│       ├── users/
│       │   └── page.tsx        # Liste utilisateurs
│       └── requests/
│           └── page.tsx        # Liste demandes
└── services/
    ├── auth.service.ts         # hasRole(), isAdmin()
    ├── User.service.ts         # getAllUsersWithPagination()
    └── Request.service.ts      # getAllRequestsWithPagination()
```

## 🎨 Design System

- **Même design** que le dashboard (gradient sombre, effets de verre)
- **Composants réutilisables** pour la maintenabilité
- **Animations fluides** et effets de survol
- **Responsive** sur tous les appareils
- **Couleurs cohérentes** avec la charte graphique

## 🚀 Utilisation

### Connexion Admin
```
Email: admin@example.org
Mot de passe: admin
```

### Navigation
1. Se connecter → Dashboard
2. Cliquer sur "Administration" dans le header
3. Choisir une section (Utilisateurs ou Demandes)

## 🛠️ Composants Réutilisables

### DashboardHeader
```tsx
<DashboardHeader user={user} showAdminButton={true} />
```

### DataTable
```tsx
<DataTable
  columns={columns}
  data={data}
  loading={loading}
  emptyMessage="Aucune donnée"
/>
```

### Pagination
```tsx
<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={handlePageChange}
/>
```

### StatCard
```tsx
<StatCard
  label="Total"
  value={100}
  gradient="from-blue-500 to-blue-700"
  icon={<svg>...</svg>}
/>
```

## 📊 API Backend

Les services attendent la réponse API Platform standard :
```json
{
  "hydra:member": [...],
  "hydra:totalItems": 150
}
```

ou

```json
{
  "member": [...],
  "totalItems": 150
}
```

## ✅ Améliorations apportées

1. ✅ **Suppression de Navbar** - Utilisation du header existant
2. ✅ **Composants réutilisables** - DRY principle
3. ✅ **Design cohérent** - Même style que le dashboard
4. ✅ **Code scalable** - Facile à étendre
5. ✅ **Meilleure maintenabilité** - Composants isolés

## � Maintenance

### Ajouter une nouvelle page admin
1. Créer `/app/admin/nouvelle-section/page.tsx`
2. Utiliser `DashboardHeader`, `DataTable`, `Pagination`
3. Ajouter une carte dans `/admin/page.tsx`
4. Ajouter le service de pagination si nécessaire

### Modifier un composant
Les composants sont dans `/components/` et peuvent être modifiés centralement.

## 📚 Fichiers principaux

**Composants créés:**
- `DashboardHeader.tsx` - Header avec bouton admin
- `DataTable.tsx` - Tableau générique
- `Pagination.tsx` - Pagination réutilisable
- `StatCard.tsx` - Carte de statistique

**Pages refactorisées:**
- `/dashboard/page.tsx` - Utilise DashboardHeader
- `/admin/page.tsx` - Design dashboard
- `/admin/users/page.tsx` - Composants réutilisables
- `/admin/requests/page.tsx` - Composants réutilisables

**Services modifiés:**
- `auth.service.ts` - hasRole(), isAdmin()
- `User.service.ts` - getAllUsersWithPagination()
- `Request.service.ts` - getAllRequestsWithPagination()

**Fichiers supprimés:**
- ~~`Navbar.tsx`~~ - Remplacé par DashboardHeader
- ~~`Navbar.css`~~
- ~~`admin-users.css`~~ - Utilise dashboard.css
- ~~`admin-requests.css`~~ - Utilise dashboard.css
