import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CountdownState {
  customDate1: string;
  customDate2: string;
  setCustomDate1: (date: string) => void;
  setCustomDate2: (date: string) => void;
}

export const useCountdownStore = create<CountdownState>()(
  persist(
    (set) => ({
      customDate1: '2024-12-31',
      customDate2: '2024-12-31',
      setCustomDate1: (date) => set({ customDate1: date }),
      setCustomDate2: (date) => set({ customDate2: date }),
    }),
    {
      name: 'countdown-storage', // 存储的名称
    },
  ),
);
