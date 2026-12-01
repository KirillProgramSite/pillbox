export interface MedicineInterface {
    id: number;
    name: string;
    category: string;
    form: string;
    quantity: number;
    remainingQuantity: number;
    unit: string;
    expirationDate: string;

    dosage?: number;
    
}