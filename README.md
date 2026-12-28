# 🪴 Plant Diary

Plant Diary is a mobile app that keeps a record of your plants: their photo, their place and the date of their last watering. It tells you when a plant needs water.

Built with **Expo**, **React Native**, **Expo Router** and **TypeScript**, as the final project of the Mobile Development module (EPI Digital School, 2026-2027).

## Features

- **My plants** (home screen): list of plants, each with its photo, name and place, and a **💧 Needs water** label when it is time to water it. A message is shown when the list is empty.
- **Add a plant**: name, place, watering frequency (every N days) and a photo taken with the camera. The form refuses an empty name, an empty place or an invalid frequency, with a clear message.
- **Plant page**: photo and all the details, a **Watered today** button that saves today's date, a **Share** button and a **Remove** button with a confirmation.
- **Saved on the phone**: plants are stored with AsyncStorage and loaded when the app starts, with a loading message.
- **Camera permission**: if the camera permission is refused, a message is shown and the app keeps working.
- **Bonus**: plants that need water are shown first.

A plant needs water when `Date.now() - lastWatered > everyDays * 24 * 60 * 60 * 1000`.

## Screenshots

| My plants | Add a plant | Plant page |
| --- | --- | --- |
| ![My plants](docs/screenshots/home.png) | ![Add a plant](docs/screenshots/add.png) | ![Plant page](docs/screenshots/plant.png) |

## Video demonstration

▶️ [Watch the demo (2-3 minutes)](https://www.youtube.com/watch?v=6OJ5Tp-OpBU)

## Project structure

```
src/
  app/
    _layout.tsx        Stack navigation, wrapped in PlantsProvider
    index.tsx          My plants (home screen)
    add.tsx            Add a plant (form + camera)
    plant/[id].tsx     Plant page (dynamic screen)
  components/
    PlantCard.tsx      Card used in the list (typed props)
  context/
    PlantsContext.tsx  Shared data, actions and AsyncStorage
  hooks/
    useNow.ts          Current time, updated when a screen is shown again
  utils/
    photos.ts          Keeps a lasting copy of the camera photo
    water.ts           needsWater() calculation
  types.ts             Plant type
```

## Installation

Requirements: [Node.js](https://nodejs.org/) and the **Expo Go** app (SDK 58) on your phone.

```bash
git clone https://github.com/Amin-haddad/Plant-Diary.git
cd Plant-Diary
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone). The phone and the computer must be on the same Wi-Fi network; otherwise run `npx expo start --tunnel`.

## Author

Amine Haddad, 3rd year Génie Logiciel, EPI Digital School, Sousse
