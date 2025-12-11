import { StyleSheet } from "react-native";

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
  //TODO: Filled card component
  return <></>;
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
