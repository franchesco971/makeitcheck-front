# Intégration Yousign - Signature Électronique de Contrats

## Vue d'ensemble

Cette fonctionnalité permet aux utilisateurs de signer électroniquement leurs contrats via Yousign directement depuis l'application.

## Flux utilisateur

### 1. Acceptation de la demande
```
Demande SUBMITTED → Utilisateur accepte → Status: ACCEPTED
```

### 2. Envoi pour signature
```
Status: ACCEPTED → Bouton "Envoyer pour signature" apparaît
↓
Clic sur le bouton
↓
- Génération du PDF du contrat (BtoB, BtoC, CtoB ou CtoC selon les profils)
- Création de la signature request sur Yousign
- Envoi d'emails aux 2 parties
↓
Status: PENDING_SIGNATURE
```

### 3. Signature
```
Les 2 parties reçoivent un email Yousign
↓
Ils cliquent sur le lien et signent électroniquement
↓
Yousign envoie des webhooks au backend
↓
Status: SIGNED
```

### 4. Téléchargement
```
Status: SIGNED → Bouton "Télécharger le PDF signé" apparaît
↓
Téléchargement du document final avec les 2 signatures
```

## Composants Frontend

### SignatureActions
**Fichier** : `/front/src/components/SignatureActions.tsx`

Composant intelligent qui affiche différentes actions selon le statut :

- **ACCEPTED** : Bouton "Envoyer pour signature"
- **PENDING_SIGNATURE** : Badge "En attente de signature..."  (animé)
- **SIGNED** : Badge vert + Bouton "Télécharger le PDF signé"

**Utilisation** :
```tsx
import SignatureActions from '@/components/SignatureActions'

<SignatureActions 
  request={request} 
  onUpdate={() => refreshData()} 
/>
```

## Nouveaux statuts

Ajoutés à `/front/src/utils/requestStatus.ts` :

```typescript
export enum RequestStatus {
  // ... statuts existants
  PENDING_SIGNATURE = 5,  // En attente de signature
  SIGNED = 6,             // Contrat signé
}
```

## Nouveaux champs dans Request

Ajoutés au modèle `/front/src/models/Request.ts` :

```typescript
export default class Request {
  // ... champs existants
  yousignSignatureRequestId?: string | null
  yousignDocumentId?: string | null
  yousignStatus?: string | null
  signedDocumentUrl?: string | null
  signedAt?: string | null
}
```

## Service Request - Nouvelles méthodes

Ajoutées à `/front/src/services/Request.service.ts` :

```typescript
// Envoyer pour signature
async sendForSignature(id: string | number): Promise<any>

// Récupérer le statut de signature
async getSignatureStatus(id: string | number): Promise<any>

// Télécharger le document signé
async downloadSignedDocument(id: string | number): Promise<Blob>
```

## Endpoints API utilisés

### POST `/api/requests/{id}/send-for-signature`
Initie le processus de signature électronique.

**Conditions** :
- Request doit être en statut `ACCEPTED`
- Pas de signature déjà en cours

**Réponse** :
```json
{
  "success": true,
  "message": "Le contrat a été envoyé pour signature. Les parties vont recevoir un email.",
  "data": {
    "requestId": 42,
    "yousignSignatureRequestId": "abc123",
    "status": "En attente de signature"
  }
}
```

### GET `/api/requests/{id}/signature-status`
Récupère le statut actuel de la signature.

**Réponse** :
```json
{
  "success": true,
  "data": {
    "requestId": 42,
    "yousignStatus": "done",
    "requestStatus": "Signée",
    "signedAt": "2026-03-05 14:30:00",
    "signedDocumentUrl": "/uploads/signed-contracts/contract_42.pdf"
  }
}
```

### GET `/api/requests/{id}/signed-document`
Télécharge le PDF signé final.

**Retour** : Fichier PDF en téléchargement direct

## Affichage des statuts

### Badges de statut
Les nouveaux statuts ont leurs propres couleurs :

- **PENDING_SIGNATURE** : Jaune/orange avec icône de stylo
- **SIGNED** : Vert émeraude avec icône de validation

### Icônes
```tsx
// PENDING_SIGNATURE
<svg>/* Icône stylo plume */</svg>

// SIGNED  
<svg>/* Icône check dans cercle */</svg>
```

## Configuration requise

### Backend
1. Clé API Yousign configurée dans `.env.local`
2. Webhook Yousign configuré (ngrok en dev)
3. Dossier `/public/uploads/signed-contracts/` avec permissions 777

### Frontend
Aucune configuration spéciale requise. Tout fonctionne automatiquement.

## Exemples d'utilisation

### Page de liste des demandes
```tsx
import SignatureActions from '@/components/SignatureActions'

{filteredRequests.map(request => (
  <div key={request.id}>
    {/* ... autres infos ... */}
    
    <SignatureActions 
      request={request} 
      onUpdate={loadRequests} 
    />
  </div>
))}
```

### Gestion des erreurs
Le composant `SignatureActions` gère automatiquement :
- Les états de chargement (spinners)
- Les erreurs (toasts d'erreur)
- Les succès (toasts de succès)

## Notifications utilisateur

Utilise `sonner` pour les toasts :

- ✅ "Contrat envoyé pour signature ! Les parties vont recevoir un email."
- ✅ "Document téléchargé avec succès"
- ❌ "Erreur lors de l'envoi pour signature"
- ❌ "Erreur lors du téléchargement du document"

## Tests

### Test manuel
1. Créer une demande
2. L'accepter → Statut ACCEPTED
3. Cliquer sur "Envoyer pour signature" → Statut PENDING_SIGNATURE
4. En mode sandbox, simuler les signatures via Yousign
5. Le webhook met à jour automatiquement → Statut SIGNED
6. Télécharger le PDF signé

### Test avec endpoint de test
```bash
# Simuler un webhook "done"
POST /api/webhooks/yousign/test
{
  "request_id": 42,
  "event_type": "signature_request.done"
}
```

## Sécurité

- ✅ Vérification du token JWT pour toutes les requêtes
- ✅ Vérification HMAC des webhooks Yousign
- ✅ Validation côté backend avant envoi en signature
- ✅ Téléchargement sécurisé des documents (authentication requise)

## Performance

- ✅ Génération PDF en mémoire (pas de fichier temporaire)
- ✅ Téléchargement en streaming (pas de chargement complet en mémoire)
- ✅ Stockage local des PDFs signés (pas de re-téléchargement depuis Yousign)

## Prochaines améliorations possibles

1. **Notifications en temps réel** : WebSocket pour notifier l'utilisateur quand le contrat est signé
2. **Historique des signatures** : Timeline des événements de signature
3. **Preview du PDF** : Aperçu avant envoi en signature
4. **Rappels automatiques** : Relance des signataires après X jours
5. **Personnalisation des emails** : Personnaliser le message d'invitation Yousign
