import {create} from 'zustand';
import type { MedicineInterface } from '../types/Medicine';

interface PillboxState {
    pillbox: MedicineInterface[];
    addMedicine: (medicine: MedicineInterface) => void;
    removeMedicine: (id: number) => void;
    updateMedicine: (updatedMedicine: MedicineInterface) => void;
}

export const usePillboxStore = create<PillboxState>()((set) => ({
    pillbox: [],
    addMedicine: (medicine: MedicineInterface) => set((state: PillboxState) => ({ pillbox: [...state.pillbox, medicine] })),
    removeMedicine: (id: number) => set((state: PillboxState) => ({ pillbox: state.pillbox.filter((m) => m.id !== id) })),
    updateMedicine: (updatedMedicine: MedicineInterface) => set((state: PillboxState) => ({ pillbox: state.pillbox.map((m) => (m.id === updatedMedicine.id ? updatedMedicine : m)) }))
}));

