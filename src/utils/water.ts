import { Plant } from '@/types';

const DAY_MS = 24 * 60 * 60 * 1000;

/** A plant needs water when more than `everyDays` days have passed since it was last watered. */
export function needsWater(plant: Plant, now: number): boolean {
  return now - plant.lastWatered > plant.everyDays * DAY_MS;
}
