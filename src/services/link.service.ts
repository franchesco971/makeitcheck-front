import fetchWrapper from "./fetchWrapper";
import { API_URL } from "../config";
import Link from "../models/Link";

class LinkService {
    public static readonly RESOURCE = "links";

    async post(toPost: any): Promise<Link> {
        const response = await fetchWrapper.post<Link>(API_URL + LinkService.RESOURCE, toPost)
        return response
    }

    async put(toPut: any) {
        const response = await fetchWrapper.put<Link>(API_URL + LinkService.RESOURCE + "/" + toPut["id"], toPut)
        return response
    }
}
 
export default new LinkService;