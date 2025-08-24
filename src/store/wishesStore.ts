import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishCard {
  id: number;
  content?: string;
  image?: string;
  completed?: boolean;
  color?: string;
}

interface WishesState {
  wishes: WishCard[];
  updateWish: (id: number, updates: Partial<WishCard>) => void;
  toggleComplete: (id: number) => void;
}

// 生成随机鲜艳颜色
const getRandomVibrantColor = () => {
  // 使用 HSL 颜色空间来确保颜色鲜艳
  const hue = Math.floor(Math.random() * 360); // 随机色相
  const saturation = Math.floor(Math.random() * 20) + 80; // 80-100% 饱和度
  const lightness = Math.floor(Math.random() * 20) + 45; // 45-65% 亮度
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export const useWishesStore = create<WishesState>()(
  persist(
    (set) => ({
      wishes: Array.from({ length: 100 }, (_, index) => ({
        id: index + 1,
        content: '',
        completed: false,
      })),

      updateWish: (id, updates) =>
        set((state) => ({
          wishes: state.wishes.map((wish) => (wish.id === id ? { ...wish, ...updates } : wish)),
        })),

      toggleComplete: (id) =>
        set((state) => ({
          wishes: state.wishes.map((wish) =>
            wish.id === id
              ? {
                  ...wish,
                  completed: !wish.completed,
                  color: !wish.completed ? getRandomVibrantColor() : undefined,
                }
              : wish,
          ),
        })),
    }),
    {
      name: 'wishes-storage',
    },
  ),
);
