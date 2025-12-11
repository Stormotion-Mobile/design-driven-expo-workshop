import { colors } from "@/constants/Colors";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import { Image } from "expo-image";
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
                element: (
                  <GlassView
                    style={{
                      marginLeft: 20,
                      width: 45,
                      height: 45,
                      borderRadius: 22.5,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: colors.glassView,
                    }}
                    isInteractive={true}
                  >
                    <Image
                      source={{ uri: IMAGE_URI }}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                      }}
                    />
                  </GlassView>
                ),
                hidesSharedBackground: true,
              },
            ],
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
