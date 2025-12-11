import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const IMAGE_URI = "https://github.com/betomoedano.png";

export default function HomeLayout() {
  const rawTheme = useColorScheme();
  const theme = rawTheme === "dark" ? "dark" : "light";
  const isGlassAvailable = isLiquidGlassAvailable();
  const blurEffect =
    theme === "dark" ? "systemMaterialDark" : "systemMaterialLight";

  //TODO: Header left profile icon

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerLargeTitle: false,
            headerTransparent: true,
            headerTintColor: theme === "dark" ? "white" : "black",
            headerBlurEffect: isGlassAvailable ? undefined : blurEffect,
            headerTitle: "",
            unstable_headerLeftItems: () => [
              {
                type: "custom",
                element: <></>,
                hidesSharedBackground: true,
              },
            ],
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
