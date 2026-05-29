import { create } from 'zustand';

export const useAppStore = create((set) => ({
  interests: [],
  setInterests: (items) => set({ interests: items }),
  userLocation: null,
  setUserLocation: (location) => set({ userLocation: location }),
  trendingLocations: [],
  setTrendingLocations: (locations) => set({ trendingLocations: locations }),
}));
