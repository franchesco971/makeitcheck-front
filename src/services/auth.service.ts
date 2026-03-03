import fetchWrapper from './fetchWrapper'
import { API_URL } from '../config'
import jwt_decode from "jwt-decode";
import User from '../models/user'

// const API_URL = "http://localhost:8080/";

class AuthService {

  isOnline: boolean;

  constructor() {
    this.isOnline = false
  }
  
  async login(credentials: { email: string; password: string }) {
    try {
      // Vider le localStorage avant la connexion pour éviter les données obsolètes
      localStorage.clear();
      
      const response: any = await fetchWrapper.post(API_URL + "login_check", credentials)
      
      if (response['token']) {
        localStorage.setItem("user", JSON.stringify(response));
        this.handleStatusChange(true)
      } else {
        console.warn("Pas de token dans la réponse:", response)
      }

      return response
    } catch (error: any) {
      console.error("Erreur de connexion complète:", error)
      
      // Gérer les erreurs spécifiques
      if (error?.status === 401) {
        throw new Error("Email ou mot de passe incorrect")
      }
      
      throw new Error(error?.message || "Erreur de connexion au serveur")
    }
  }

  logout() {
    this.handleStatusChange(false)
    // console.log(this.isOnline)
    localStorage.removeItem("user");
  }

  register(user: User) {
    // console.log(user)
    const userData: any = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      password: user.password,
      job: user.job,
      isProfessional: user.isProfessional || false
    };

    // Ajouter le SIRET uniquement s'il est renseigné
    if (user.siret && user.siret.trim() !== '') {
      userData.siret = user.siret;
    }

    return fetchWrapper.post(API_URL + "users", userData);
  }
  
  getParsedUser() {
    try {
      let storedUser = localStorage.getItem('user')
      if (storedUser) {
        return JSON.parse(storedUser)  
      }
      return null
    } catch (error) {
      console.error("Erreur lors de la lecture de l'utilisateur:", error)
      // Nettoyer le localStorage en cas d'erreur
      localStorage.removeItem('user')
      return null
    }
  }

  getCurrentUser(): User| null {
    
    const parsed = this.getParsedUser()
    // console.log(jwt_decode(parsed.token))
    return parsed ? jwt_decode(parsed.token) as User : null
  }

  getIsOnline(handleStatusChange: Function) {
    this.isOnline = this.getCurrentUser() ? true : false
    return this.isOnline
  }

  handleStatusChange(status: boolean) {
    this.isOnline = status
  }

  getToken() {
    const user = this.getParsedUser()
  
    if (user && user.token) {
      return 'Bearer ' + user.token
    }
    
    return false
  }

  getId(): number | boolean {
    const user = this.getCurrentUser()
    
    return (user && user.id)? user.id : false;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser()
    if (!user) return false
    
    // Décoder le token pour obtenir les rôles
    const parsed = this.getParsedUser()
    if (!parsed?.token) return false
    
    try {
      const decodedToken: any = jwt_decode(parsed.token)
      const roles = decodedToken.roles || []
      return roles.includes(role)
    } catch (error) {
      console.error("Erreur lors de la vérification du rôle:", error)
      return false
    }
  }

  isAdmin(): boolean {
    return this.hasRole('ROLE_ADMIN')
  }
}

export default new AuthService();