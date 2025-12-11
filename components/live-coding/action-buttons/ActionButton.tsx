import { colors } from "@/constants/Colors";
import { Button, Image, Text, VStack } from "@expo/ui/swift-ui";
import { padding } from "@expo/ui/swift-ui/modifiers";
import { type SFSymbol } from "sf-symbols-typescript";

export type ActionButtonType = {
  icon: SFSymbol;
  label: string;
};

export function ActionButton({ icon, label }: ActionButtonType) {
  return (
    <VStack spacing={10}>
      <Button variant="glassProminent" color={colors.glassButton}>
        <Image
          systemName={icon}
          size={20}
          modifiers={[padding({ vertical: 5, horizontal: 20 })]}
        />
      </Button>
      <Text size={14} color="white">
        {label}
      </Text>
    </VStack>
  );
}
