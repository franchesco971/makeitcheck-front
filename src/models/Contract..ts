import Benefit from "./Benefit"
import Project from "./Project"
import Request from "./Request"

export interface VatRate {
    id: number
    label: string
    rate: string
}

export default class Contract {
    id?: string
    status: number
    score?: number
    contractDate?: string
    modelContract?: object
    project?: Project
    benefit?: Benefit
    requestDate?: string
    requests?: Request[]
    title?: string
    description?: string
    hourRate?: number
    dailyRate?: number
    startDate?: string
    endDate?: string
    vatRate?: VatRate
}