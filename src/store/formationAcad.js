// store/formationAcad.js
import { create } from "zustand";

export const formationStore = create((set) => ({
    formations: [],

    // add a new formation (empty object for now)
    addFormation: () =>
        set((state) => ({
            formations: [
                ...state.formations,
                {
                    etablissement: "",
                    diplome: "",
                    domaine: "",
                    anneeDebut: "",
                    anneeFin: "",
                    note: "",
                    pays: "",
                },
            ],
        })),

    // remove by index
    removeFormation: (index) =>
        set((state) => ({
            formations: state.formations.filter((_, i) => i !== index),
        })),

    // update one field in one formation
    setFieldFormation: (index, field, value) =>
        set((state) => {
            const updated = [...state.formations];
            updated[index] = { ...updated[index], [field]: value };
            return { formations: updated };
        }),

    // reset
    resetFormations: () => set({ formations: [] }),
}));
