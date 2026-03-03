import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
// import authHeader from './auth-header';
// const authHeader = require('./auth-header')
// import http from './http';
import User from '../models/user'
import utils from './utils';

class UserService {
  public static readonly ITEM_NAME = "users";

  async getUser(id: number): Promise<User>{
    // return axios.get(API_URL + 'users/' + id).then<User>(response => response.data)
    const response = await fetchWrapper.get<User>(API_URL + UserService.ITEM_NAME + '/' + id)
    return response
  }

  async putUser(id: number, userToPost: User) {
    // console.log(userToPost)
    
      const response = await fetchWrapper.put<User>(API_URL + UserService.ITEM_NAME + '/' + id, userToPost)
      return response
  }

  async getUsers(term: string = "", group: string = ""): Promise<User[]>
    {
        const response: any = await fetchWrapper.get(API_URL + UserService.ITEM_NAME + utils.addParameters(term, group, "username"))
        return response['hydra:member']
    }

  async getAllUsersWithPagination(page: number = 1, itemsPerPage: number = 30): Promise<{ users: User[], totalItems: number }> {
    const response: any = await fetchWrapper.get(`${API_URL}${UserService.ITEM_NAME}?page=${page}&itemsPerPage=${itemsPerPage}`)
    return {
      users: response['hydra:member'] || response['member'] || [],
      totalItems: response['hydra:totalItems'] || response['totalItems'] || 0
    }
  }

  // getCurrentUser() {

  //   return http.get(A)
  // }

  // getPublicContent() {
  //   return axios.get(API_URL + 'all');
  // }

  // getUserBoard() {
  //   return axios.get(API_URL + 'user', { headers: authHeader() });
  // }

  // getModeratorBoard() {
  //   return axios.get(API_URL + 'mod', { headers: authHeader() });
  // }

  // getAdminBoard() {
  //   return axios.get(API_URL + 'admin', { headers: authHeader() });
  // }
}

export default new UserService();