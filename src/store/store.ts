// Store is the custom hook in zustand
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface Habit {
  id: string;
  name: string;
  frequency: "daily" | "weekly";
  completedDates: string[];
  createdAt: string;
}

interface HabitState {
  habits: Habit[];
  addHabit: (name: string, frequency: "daily" | "weekly") => void;
  removeHabit: (id: string) => void;
  markHabitAsCompleted: (id: string, date: string) => void;
}

const useHabitStore = create<HabitState>()(
  devtools(
    persist(
      (set) => {
        return {
          habits: [],
          addHabit: (name, frequency) => {
            set((state) => {
              const newHabit: Habit = {
                id: crypto.randomUUID(),
                name,
                frequency,
                completedDates: [],
                createdAt: new Date().toISOString(),
              };
              return { habits: [...state.habits, newHabit] };
            });
          },
          removeHabit: (id) => {
            set((state) => {
              return {
                habits: state.habits.filter((habit) => habit.id !== id),
              };
            });
          },
          markHabitAsCompleted: (id, date) => {
            set((state) => {
              return {
                habits: state.habits.map((habit) =>
                  habit.id === id
                    ? {
                        ...habit,
                        completedDates: [...habit.completedDates, date],
                      }
                    : habit,
                ),
              };
            });
          },
        };
      },
      { name: "habit-store" },
    ),
  ),
);

export default useHabitStore;
