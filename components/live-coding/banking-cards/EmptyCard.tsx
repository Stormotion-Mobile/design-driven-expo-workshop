import { CARD_HEIGHT, CARD_WIDTH } from "@/constants/cards";
import { colors } from "@/constants/Colors";
import { Button, Host, Image } from "@expo/ui/swift-ui";
import { padding } from "@expo/ui/swift-ui/modifiers";
import { GlassView } from "expo-glass-effect";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type EmptyCardProps = {
  active: boolean;
  onPress: () => void;
};

export function EmptyCard({ active, onPress }: EmptyCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[
        styles.cardTouchable,
        { transform: [{ scale: active ? 1 : 0.85 }] },
      ]}
    >
      <GlassView
        glassEffectStyle="clear"
        style={[
          {
            borderRadius: 20,
            padding: 24,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.glassView,
            width: CARD_WIDTH,
            height: CARD_HEIGHT,
          },
        ]}
      >
        <Host>
          <Button variant="glass" modifiers={[padding({ all: 4 })]}>
            <Image systemName="plus" color="#667eea" size={31} />
          </Button>
        </Host>

        <Text style={styles.addCardText}>Add card</Text>
      </GlassView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardTouchable: {
    marginRight: 0,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1c1d3272",
  },
  addCardText: {
    fontSize: 16,
    marginTop: 30,
    marginBottom: -20,
    fontWeight: "600",
    color: "white",
  },
});
