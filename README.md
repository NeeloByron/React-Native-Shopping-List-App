# React Native Shopping List App 

A clean, user-friendly shopping list application built with React Native and Redux. Users can add, edit, delete and check off items, with data persisted locally between app sessions.

## Features 

- **State Manangement:** Powered by Redux for predictable state updates.
- **Persistence:** Saves your shopping list using `@react-native-async-storage/async-storage` so data survives app restarts.
- **CRUD Operations:** Add, edit (name/quantity), delete and mark items as purchased.
- **Visual Feedback:** Includes error validation for empty inputs and toast notifications for actions.
- **Accessibility:** Screen-reader friendly with proper `accessibilityLabel` and `accessibilityRole` attributes.

## Tech Stack

- **Framework:** React Native (Expo)
- **State Management:** Redux, React-Redux
- **Storage:** AsyncStorage
- **Testing:** Jest & React Test Renderer

## Prerequisites 

- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)
- [Expo Go](https://expo.dev/client) app on your physical mobile device (iOS/Android) OR an Android/iOS Emulator

## Installation & setup

1. **Clone the repository:**
 ```bash
   git clone https://github.com/NeeloByron/React-Native-Shopping-List-App.git
   cd <React-Native-Shopping-List-App>
```

2. **Install dependencies:**
  ```bash
    npm install
 ```

3. **Start the applcation:**
 ```bash
    npx expo start 
 ```