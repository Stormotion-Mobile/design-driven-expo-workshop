import { BlurView } from "expo-blur";
import { Image as ExpoImage } from "expo-image";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CardCarousel from "../CardCarousel";
import Operations from "../Operations";
import { AppProvider } from "../liquid-glass/AppContext";
import { ActionButtonsList } from "../live-coding/action-buttons/ActionButtonsList";

export default function BasicUsageVideo() {
  return (
    <AppProvider>
      <SafeAreaView edges={["top"]}>
        <ExpoImage
          source={require("../../assets/icons/bg.png")}
          style={StyleSheet.absoluteFill}
        />
        <BlurView
          tint="prominent"
          intensity={15}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={{
            marginTop: 40,
            padding: 16,
            height: "100%",
          }}
        >
          <CardCarousel />
          <ActionButtonsList />
          <Operations />
        </View>
      </SafeAreaView>
    </AppProvider>
  );
}
