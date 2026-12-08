import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import Toast from "react-native-toast-message";
import { store, initStore } from "../store";
// @ts-ignore CSS imports are handled by the app bundler.
import "../global.css";

export default function RootLayout() {
  // "ready" is the false until the saved shopping list has been loaded
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // load the saved items, then say we're ready. ( even if loading failed so the app still opens instead of showing a spinner forver)
    initStore().catch(() => {}).finally(() => setReady(true));
  }, []);

  // while loading, show a spinner
  if (!ready) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return (
     <Provider store={store}>
       <Stack screenOptions={{ headerShown: false }} />;
       <Toast />
    </Provider>
  );
}
