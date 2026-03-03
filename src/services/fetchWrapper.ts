import authHeader from './auth-header';

interface FetchOptions extends RequestInit {
    headers?: Record<string, string>;
}

class FetchWrapper {
    async get<T>(url: string): Promise<T> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };
        
        const token = authHeader();
        if (token) {
            headers['Authorization'] = token;
        }

        const response = await fetch(url, {
            method: 'GET',
            headers,
        });

        if (!response.ok) {
            throw await this.handleError(response);
        }

        return response.json();
    }

    async post<T>(url: string, data: any): Promise<T> {
        // Utiliser application/ld+json pour API Platform, sauf pour login_check
        const contentType = url.includes('login_check') 
            ? 'application/json' 
            : 'application/ld+json';
            
        const headers: Record<string, string> = {
            'Content-Type': contentType,
        };
        
        const token = authHeader();
        if (token) {
            headers['Authorization'] = token;
        }

        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw await this.handleError(response);
        }

        // Vérifier si la réponse contient du JSON
        const responseContentType = response.headers.get('content-type');
        
        if (responseContentType && (responseContentType.includes('application/json') || responseContentType.includes('application/ld+json'))) {
            return response.json();
        }
        
        // Si pas de JSON, retourner un objet vide ou le texte
        const text = await response.text();
        return (text ? JSON.parse(text) : {}) as T;
    }

    async put<T>(url: string, data: any): Promise<T> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/ld+json',
        };
        
        const token = authHeader();
        if (token) {
            headers['Authorization'] = token;
        }

        const response = await fetch(url, {
            method: 'PUT',
            headers,
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw await this.handleError(response);
        }

        return response.json();
    }

    async delete<T>(url: string): Promise<T> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };
        
        const token = authHeader();
        if (token) {
            headers['Authorization'] = token;
        }

        const response = await fetch(url, {
            method: 'DELETE',
            headers,
        });

        if (!response.ok) {
            throw await this.handleError(response);
        }

        // Les requêtes DELETE ne retournent généralement pas de contenu (204 No Content)
        // Vérifier si la réponse a du contenu avant de parser
        const contentType = response.headers.get('content-type');
        
        if (response.status === 204 || !contentType) {
            return {} as T;
        }
        
        if (contentType && (contentType.includes('application/json') || contentType.includes('application/ld+json'))) {
            const text = await response.text();
            return text ? JSON.parse(text) : {} as T;
        }
        
        return {} as T;
    }

    private async handleError(response: Response): Promise<any> {
        let errorData;
        const contentType = response.headers.get('content-type');
        
        try {
            // Vérifier si la réponse contient du JSON
            if (contentType && contentType.includes('application/json')) {
                errorData = await response.json();
            } else {
                const text = await response.text();
                errorData = text ? { message: text } : { message: response.statusText };
            }
        } catch (error) {
            errorData = { message: response.statusText || 'Erreur inconnue' };
        }

        // Gérer l'expiration du token (401 Unauthorized)
        if (response.status === 401) {
            // Vérifier si on n'est pas déjà sur la page de login pour éviter une boucle infinie
            if (globalThis.window !== undefined && !globalThis.window.location.pathname.includes('/login')) {
                // Supprimer le token expiré
                localStorage.removeItem('user');
                // Rediriger vers la page de login
                globalThis.window.location.href = '/login';
            }
        }

        return {
            status: response.status,
            statusText: response.statusText,
            message: errorData.message || errorData.error || response.statusText,
            data: errorData,
        };
    }
}

export default new FetchWrapper();
