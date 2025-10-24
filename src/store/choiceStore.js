import { create } from "zustand";
export const choiceStore = create((set) => ({
    choices: [],


    addchoice: () =>
        set((state) => {
            if (state.choices.length >= 6) {
                return state; // Do nothing if already 6
            }
            return {
                choices: [
                    ...state.choices,
                    {
                        id: Date.now(),
                        name: "",
                        niveau: "",
                        campuses: [null, null, null],
                        ordre: "",
                    },
                ],
            };
        }),
    //  update by id

    updateChoice: (id, field, value) =>
        set((state) => ({
            choices: state.choices.map((choice) =>
                choice.id === id ? { ...choice, [field]: value } : choice
            ),
        })),
    updateCampus: (id, index, value) =>
        set((state) => ({
            choices: state.choices.map((c) =>
                c.id === id
                    ? {
                        ...c,
                        campuses: [
                            ...c.campuses.slice(0, index),
                            value,
                            ...c.campuses.slice(index + 1),
                        ],
                    }
                    : c
            ),
        })),
    //  remove by id
    removechoix: (id) =>
        set((state) => ({
            choices: state.choices.filter((c) => c.id !== id),
        })),

    // update one field in one choice option
    setFieldchoice: (index, field, value) =>
        set((state) => {
            const updated = [...state.choices];
            updated[index] = { ...updated[index], [field]: value };
            return { choices: updated };
        }),

    resetchoices: () => set({ choices: [] }),
    resetOrdre: (id) =>
        set((state) => ({
            choices: state.choices.map((choice) =>
                choice.id === id ? { ...choice, ordre: "" } : choice
            ),
        })),
}));
