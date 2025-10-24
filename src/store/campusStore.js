import { create } from "zustand";

export const campusStore = create((set) => ({
    // initially 3 empty slots
    selectedCampuses: [null, null, null],

    // update one campus by index (0,1,2)
    setCampus: (index, value) =>
        set((state) => {
            const updated = [...state.selectedCampuses];
            updated[index] = value;
            return { selectedCampuses: updated };
        }),

    // optional: reset all selections
    resetCampuses: () =>
        set(() => ({
            selectedCampuses: [null, null, null],
        })),
}));
