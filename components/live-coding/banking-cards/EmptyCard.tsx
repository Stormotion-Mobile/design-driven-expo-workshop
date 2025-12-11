import { StyleSheet } from "react-native";

type EmptyCardProps = {
  active: boolean;
  onPress: () => void;
};

export function EmptyCard({ active, onPress }: EmptyCardProps) {
  //TODO: Empty card component
  return <></>;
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
