import Benefit from "./Benefit"
import User from "./user"

export default class Rate {
    id: string
    hourRate: string | number
    benefit: Benefit
    dayRate: string | number
    provider?: User | string  // Can be User object or IRI string
}