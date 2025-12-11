import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";

export default function HomeLayout() {
  const rawTheme = useColorScheme();
  const theme = rawTheme === "dark" ? "dark" : "light";
  const isGlassAvailable = isLiquidGlassAvailable();
  const blurEffect =
    theme === "dark" ? "systemMaterialDark" : "systemMaterialLight";

  const handleAddItem = () => {
    console.log("Add Item pressed");
  };

  const handleSearch = () => {
    console.log("Search pressed");
  };

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerLargeTitle: true,
          headerTransparent: true,
          headerTintColor: theme === "dark" ? "white" : "black",
          headerLargeStyle: { backgroundColor: "transparent" },
          headerBlurEffect: isGlassAvailable ? undefined : blurEffect,
          title: "Home",
          unstable_headerLeftItems: (props) => [
            {
              type: "custom",
              element: (
                <GlassView
                  style={{
                    marginLeft: 16,
                    width: 45,
                    height: 45,
                    borderRadius: 22.5,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  isInteractive={true}
                >
                  <Image
                    source={{ uri: "https://github.com/betomoedano.png" }}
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
            {
              type: "button",
              label: "Add",
              icon: {
                name: "plus",
                type: "sfSymbol",
              },
              variant: "done",
              onPress: handleAddItem,
              accessibilityLabel: "Add new item",
            },
            {
              type: "button",
              label: "Search",
              icon: {
                name: "magnifyingglass",
                type: "sfSymbol",
              },
              variant: "plain",
              onPress: handleSearch,
              accessibilityLabel: "Search items",
            },
          ],
        }}
      />
      <Stack.Screen
        name="sheet"
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: [0.25, 0.5],
          sheetGrabberVisible: false,
          contentStyle: {
            backgroundColor: isLiquidGlassAvailable() ? "transparent" : "white",
          },
        }}
      />
    </Stack>
  );
}
