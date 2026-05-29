import { create } from 'zustand';

type Location = { latitude: number; longitude: number } | null;

interface AppState {
  interests: string[];
  setInterests: (items: string[]) => void;
  userLocation: Location;
  setUserLocation: (location: Location) => void;
  trendingLocations: any[];
  setTrendingLocations: (locations: any[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  interests: [],
  setInterests: (items) => set({ interests: items }),
  userLocation: null,
  setUserLocation: (location) => set({ userLocation: location }),
  trendingLocations: [],
  setTrendingLocations: (locations) => set({ trendingLocations: locations }),
}));
