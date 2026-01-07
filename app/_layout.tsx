import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
          headerTitleAlign: "center",
          headerTitleStyle: { color: "white" },
          headerStyle: { backgroundColor: "#1065a1ff" },
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: "Home",
          headerTitleAlign: "center",
          headerTitleStyle: { color: "white" },
          headerStyle: { backgroundColor: "#1065a1ff" },
        }}
      />
      <Stack.Screen
        name="contact"
        options={{
          title: "Home",
          headerTitleAlign: "center",
          headerTitleStyle: { color: "white" },
          headerStyle: { backgroundColor: "#1065a1ff" },
        }}
      />
    </Stack>
  );
}
