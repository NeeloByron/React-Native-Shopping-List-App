import { Stack } from "expo-router";
// @ts-ignore CSS imports are handled by the app bundler.
import "../global.css";

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
