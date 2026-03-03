export default function authHeader() {
    try {
        const userString = localStorage.getItem('user');
        
        // Si pas de user dans localStorage, retourner false
        if (!userString) {
            return false;
        }
        
        const user = JSON.parse(userString);
        
        if (user && user.token) {
            return 'Bearer ' + user.token;
        } else {
            return false;
        }
    } catch (error) {
        console.error("Erreur lors de la lecture du token:", error);
        // En cas d'erreur, nettoyer le localStorage
        localStorage.removeItem('user');
        return false;
    }
}