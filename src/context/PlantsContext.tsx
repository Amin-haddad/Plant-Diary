import { createContext, ReactNode, useContext, useState } from 'react';
import { Plant } from '@/types';

type NewPlant = Omit<Plant, 'id' | 'lastWatered'>;

type PlantsContextValue = {
  plants: Plant[];
  addPlant: (data: NewPlant) => void;
  removePlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);

  function addPlant(data: NewPlant) {
    const newPlant: Plant = { id: Date.now().toString(), lastWatered: Date.now(), ...data };
    // new array instead of push
    setPlants((current) => [newPlant, ...current]);
  }

  function removePlant(id: string) {
    setPlants((current) => current.filter((plant) => plant.id !== id));
  }

  return (
    <PlantsContext.Provider value={{ plants, addPlant, removePlant }}>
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
