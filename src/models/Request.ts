import Contract from "./Contract."
import User from "./user"

export default class Request {
    id: string
    requestStatus: number
    requestDate?: string
    confirmationDate?: string
    contract?: Contract | string
    provider?: User | string
}
