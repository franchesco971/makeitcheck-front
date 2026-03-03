export enum AvailabilityStatus {
    AVAILABLE = 'available',
    BUSY = 'busy',
    MAYBE = 'maybe'
}

export default class Availability {
    '@id'?: string;
    '@type'?: string;
    id: string = '';
    user?: any;
    startDate: string = '';
    endDate: string = '';
    status: AvailabilityStatus = AvailabilityStatus.AVAILABLE;
    notes?: string;

    constructor(data?: Partial<Availability>) {
        if (data) {
            Object.assign(this, data);
        }
    }
}
