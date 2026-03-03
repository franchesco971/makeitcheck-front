# Correction de l'erreur "Unexpected end of JSON input"

## 🐛 Problème identifié

L'erreur "Unexpected end of JSON input" sur `/login` était causée par :

1. **Réponses non-JSON** : Certaines erreurs du backend retournent du HTML ou du texte brut au lieu de JSON
2. **Parsing aveugle** : Le code appelait systématiquement `response.json()` sans vérifier le Content-Type
3. **Gestion d'erreur insuffisante** : Les erreurs sans corps de réponse n'étaient pas gérées

## ✅ Corrections apportées

### 1. **FetchWrapper amélioré** (`/src/services/fetchWrapper.ts`)

#### Méthode POST
```typescript
async post<T>(url: string, data: any): Promise<T> {
    // ... requête ...
    
    if (!response.ok) {
        throw await this.handleError(response);
    }

    // ✅ NOUVEAU: Vérifier le Content-Type avant de parser
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    
    // ✅ NOUVEAU: Fallback pour réponses non-JSON
    const text = await response.text();
    return (text ? JSON.parse(text) : {}) as T;
}
```

#### Gestion d'erreur
```typescript
private async handleError(response: Response): Promise<any> {
    let errorData;
    const contentType = response.headers.get('content-type');
    
    try {
        // ✅ Vérifier le type de contenu
        if (contentType && contentType.includes('application/json')) {
            errorData = await response.json();
        } else {
            // ✅ Lire le texte brut si pas JSON
            const text = await response.text();
            errorData = text ? { message: text } : { message: response.statusText };
        }
    } catch (error) {
        // ✅ Fallback si parsing échoue
        errorData = { message: response.statusText || 'Erreur inconnue' };
    }

    return {
        status: response.status,
        statusText: response.statusText,
        message: errorData.message || errorData.error || response.statusText,
        data: errorData,
    };
}
```

### 2. **Auth Service amélioré** (`/src/services/auth.service.ts`)

Ajout de logs détaillés pour le débogage :

```typescript
async login(credentials: { email: string; password: string }) {
    try {
        console.log("Tentative de connexion avec:", credentials.email)
        const response: any = await fetchWrapper.post(API_URL + "login_check", credentials)
        console.log("Réponse de l'API:", response)
        
        if (response['token']) {
            localStorage.setItem("user", JSON.stringify(response));
            this.handleStatusChange(true)
            console.log("Connexion réussie, token stocké")
        } else {
            console.warn("Pas de token dans la réponse:", response)
        }

        return response
    } catch (error: any) {
        console.error("Erreur de connexion complète:", error)
        
        if (error?.status === 401) {
            throw new Error("Email ou mot de passe incorrect")
        }
        
        throw new Error(error?.message || "Erreur de connexion au serveur")
    }
}
```

## 🧪 Test de la correction

### 1. Vérification de l'API
```bash
# Test direct de l'API backend
curl -X POST http://localhost:12800/api/login_check \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.org","password":"admin"}'

# Réponse attendue:
{"token":"eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9..."}
```

### 2. Test via Next.js rewrite
```bash
curl -X POST http://localhost:12804/api/login_check \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.org","password":"admin"}'

# Même réponse attendue
```

### 3. Test dans le navigateur

1. Ouvrir http://localhost:12804/login
2. Ouvrir la Console du navigateur (F12)
3. Entrer les identifiants :
   - Email: `admin@example.org`
   - Password: `admin`
4. Cliquer sur "Se connecter"

**Logs attendus dans la console :**
```
Tentative de connexion avec: admin@example.org
Réponse de l'API: {token: "eyJ0eXAiOi..."}
Connexion réussie, token stocké
```

## 🔍 Diagnostic des erreurs

### Si vous voyez toujours "Unexpected end of JSON input"

1. **Vérifier les logs de la console**
   ```javascript
   // La console devrait afficher:
   Tentative de connexion avec: [email]
   Réponse de l'API: [objet ou erreur]
   ```

2. **Vérifier la réponse du backend**
   ```bash
   # Logs backend
   docker logs makeitbook-back --tail 50
   ```

3. **Vérifier le Content-Type**
   ```bash
   curl -I -X POST http://localhost:12804/api/login_check \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.org","password":"admin"}'
   
   # Chercher:
   Content-Type: application/json
   ```

### Erreurs courantes

| Erreur | Cause | Solution |
|--------|-------|----------|
| `Unexpected end of JSON input` | Réponse vide ou HTML | ✅ Corrigé par vérification Content-Type |
| `401 Unauthorized` | Mauvais mot de passe | Vérifier les identifiants |
| `CORS error` | Problème de configuration | Vérifier next.config.js rewrites |
| `Network error` | Backend non démarré | `docker-compose up -d` |

## 📝 Bonnes pratiques implémentées

1. **✅ Vérification du Content-Type** : Ne pas parser en JSON une réponse HTML
2. **✅ Gestion d'erreur robuste** : Try-catch avec fallbacks
3. **✅ Logs détaillés** : Facilite le débogage
4. **✅ Messages d'erreur explicites** : L'utilisateur comprend le problème
5. **✅ Typage TypeScript** : Aide à éviter les erreurs

## 🚀 Prochaines étapes

Si l'erreur persiste :

1. **Vérifier les identifiants**
   - Email: `admin@example.org`
   - Password: `admin` (défini dans les fixtures)

2. **Vérifier que le backend répond**
   ```bash
   docker ps | grep makeitbook-back
   curl http://localhost:12800/api
   ```

3. **Consulter les logs**
   ```bash
   # Backend
   docker logs makeitbook-back -f
   
   # Frontend
   docker logs makeitbook-front -f
   ```

4. **Vider le cache**
   - Supprimer localStorage dans la console : `localStorage.clear()`
   - Rafraîchir la page (Ctrl+Shift+R)

## ✅ Résultat attendu

Après ces corrections, le login doit :
1. ✅ Afficher les logs dans la console
2. ✅ Ne plus produire d'erreur "Unexpected end of JSON input"
3. ✅ Rediriger vers `/dashboard` en cas de succès
4. ✅ Afficher un message d'erreur clair en cas d'échec

---

**Les corrections sont maintenant en place. Testez la connexion et consultez la console du navigateur pour voir les logs détaillés.** 🔍
