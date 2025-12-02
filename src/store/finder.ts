import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface FinderState {
  selected: string;
  setSelected: (value: string) => void;
}

const useFinderStore = create<FinderState>()(
  immer((set) => ({
    selected: "work",

    setSelected: (value) =>
      set((state) => {
        state.selected = value; // immer lets us mutate
      }),
  }))
);

export default useFinderStore;
