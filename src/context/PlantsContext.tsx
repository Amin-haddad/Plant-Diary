import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Plant } from '@/types';
import { deletePhoto } from '@/utils/photos';

const STORAGE_KEY = 'plant-diary/plants';

type NewPlant = Omit<Plant, 'id' | 'lastWatered'>;

type PlantsContextValue = {
  plants: Plant[];
  loaded: boolean;
  addPlant: (data: NewPlant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loaded, setLoaded] = useState(false);

  // 1. Load the saved plants once, when the app starts
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => {
        if (json) {
          setPlants(JSON.parse(json));
        }
      })
      .finally(() => setLoaded(true));
  }, []);

  // 2. Save the list every time it changes (only after loading finished,
  //    otherwise the empty starting list would overwrite the saved one)
  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
    }
  }, [plants, loaded]);

  function addPlant(data: NewPlant) {
    const newPlant: Plant = { id: Date.now().toString(), lastWatered: Date.now(), ...data };
    // new array instead of push
    setPlants((current) => [newPlant, ...current]);
  }

  function removePlant(id: string) {
    deletePhoto(plants.find((plant) => plant.id === id)?.photoUri);
    setPlants((current) => current.filter((plant) => plant.id !== id));
  }

  function waterPlant(id: string) {
    // new array with a new object for the watered plant (no mutation)
    setPlants((current) =>
      current.map((plant) => (plant.id === id ? { ...plant, lastWatered: Date.now() } : plant)),
    );
  }

  return (
    <PlantsContext.Provider value={{ plants, loaded, addPlant, removePlant, waterPlant }}>
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) {
    throw new Error('usePlants() must be used inside <PlantsProvider>');
  }
  return context;
}
