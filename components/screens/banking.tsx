import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppProvider } from "../liquid-glass/AppContext";

export default function BasicUsageVideo() {
  return (
    <AppProvider>
      <SafeAreaView edges={["top"]}>
        {/* TODO: Background image and blur */}

        <View
          style={{
            marginTop: 40,
            padding: 16,
            height: "100%",
          }}
        >
          {/* TODO: Card carousel */}

          {/* TODO: Action buttons */}

          {/* TODO: All operations */}
        </View>
      </SafeAreaView>
    </AppProvider>
  );
}
