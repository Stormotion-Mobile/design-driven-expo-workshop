import { CARD_HEIGHT, CARD_WIDTH } from "@/constants/cards";
import { GlassView } from "expo-glass-effect";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type FilledCardProps = {
  id: number;
  number: string;
  color: string;
  active: boolean;
  onPress: () => void;
};

export function FilledCard({
  color,
  number,
  active,
  onPress,
}: FilledCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[
        styles.cardTouchable,
        {
          transform: [{ scale: active ? 1 : 0.85 }],
          opacity: active ? 1 : 0.85,
        },
      ]}
    >
      <GlassView
        glassEffectStyle="clear"
        style={{
          borderRadius: 20,
          padding: 24,
          justifyContent: "space-between",
          backgroundColor: color,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
        }}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardType}>CARD</Text>
          <View style={styles.cardChip} />
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.cardNumberLabel}>Card number</Text>
          <Text style={styles.cardNumber}>{number}</Text>
        </View>
      </GlassView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardTouchable: { marginRight: 0 },
  card: {
    borderRadius: 20,
    padding: 24,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardType: { fontSize: 12, fontWeight: "600", color: "rgba(255,255,255,0.9)" },
  cardChip: {
    width: 40,
    height: 30,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 6,
  },
  cardFooter: { gap: 6 },
  cardNumberLabel: { fontSize: 12, color: "rgba(255,255,255,0.8)" },
  cardNumber: {
    fontSize: 22,
    fontWeight: "600",
    color: "white",
    letterSpacing: 2,
  },
});
