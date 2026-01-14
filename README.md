# DummyProject

A React Native e-commerce app with shopping cart functionality, built with Redux Toolkit, Redux Persist, and MMKV storage.

## Features

- **Home Screen**: Browse products in a 2-column grid with infinite scrolling
- **Cart Management**: Add/remove items from cart with persistent storage
- **Language Settings**: Switch between English and Arabic
- **State Persistence**: Cart and settings persist across app restarts using MMKV
- **E2E Testing**: Maestro test flows for iOS and Android

## Tech Stack

- React Native 0.83.1
- React Navigation (Native Stack)
- Redux Toolkit with Redux Persist
- MMKV for fast, persistent storage
- TypeScript
- Maestro for E2E testing

## Getting Started

### Prerequisites

- Node.js >= 20
- React Native development environment set up
- iOS: Xcode and CocoaPods
- Android: Android Studio

### Installation

```bash
# Install dependencies
npm install

# iOS: Install CocoaPods
cd ios && bundle exec pod install && cd ..
```

### Running the App

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## E2E Testing with Maestro

```bash
# Run tests on iOS
npm run maestro:cart:ios

# Run tests on Android
npm run maestro:cart:android
```

## Project Structure

```
src/
├── components/     # Reusable components (Header)
├── data/          # Static data (products)
├── navigation/    # Navigation setup
├── screens/       # Home and Cart screens
└── store/         # Redux store, slices, and persistence
```

## License

MIT
