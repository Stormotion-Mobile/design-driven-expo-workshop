import { colors } from "@/constants/Colors";
import { HStack, Image, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import { font, padding } from "@expo/ui/swift-ui/modifiers";
import { type SFSymbol } from "sf-symbols-typescript";

export type OperationItemType = {
  icon: SFSymbol;
  title: string;
  amount: string;
  type: "buy" | "topUp";
};

export function OperationItem({
  icon,
  title,
  amount,
  type = "buy",
}: OperationItemType) {
  return (
    <HStack spacing={10} modifiers={[padding({ horizontal: 20 })]}>
      <Image systemName={icon} size={28} color={colors.operationIcon} />
      <VStack spacing={2} alignment="leading">
        <Text color={colors.primaryText}>{title}</Text>
        <Text color={colors.secondaryText} modifiers={[font({ size: 12 })]}>
          {type === "buy" ? "Buy" : "Top Up"}
        </Text>
      </VStack>
      <Spacer />
      <Text
        color={type === "buy" ? colors.operationBuy : colors.operationTopUp}
      >
        {amount}
      </Text>
    </HStack>
  );
}
