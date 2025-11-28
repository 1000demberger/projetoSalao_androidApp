import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tela inicial obrigatória */}
      <Stack.Screen name="login" />

      {/* Agrupamento das telas principais */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
