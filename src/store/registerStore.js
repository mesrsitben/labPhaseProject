import { create } from "zustand";

export const registerStore = create((set) => ({
    //  state 1
    step1Data: {
        nom: "",
        prenom: "",
        datenaisance: "",
        nationalite: "",
        email: "",
        telephone: "",
        numeropassport: ""
    },
    // state 2 
    step2Data: {
        diplomeactuel: "",
        motivation: "",
    },

    // update one field
    setField: (field, value) =>
        set((state) => ({
            step1Data: {
                ...state.step1Data,
                [field]: value,
            },
        })),

    // update one field in step2
    setFieldStep2: (field, value) =>
        set((state) => ({
            step2Data: {
                ...state.step2Data,
                [field]: value,
            },
        })),

    // reset
    resetForm: () => set({
        step1Data: {
            nom: "",
            prenom: "",
            datenaisance: "",
            nationalite: "",
            email: "",
            telephone: "",
            numeropassport: ""
        }
    }),
    resetStep2: () =>
        set({
            step2Data: {
                diplomeactuel: "",
                motivation: "",
            },
        }),
}));
