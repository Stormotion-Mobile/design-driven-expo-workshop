import { colors } from "@/constants/Colors";
import { operations } from "@/constants/operations";
import { Button, HStack, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import { font, padding } from "@expo/ui/swift-ui/modifiers";
import { OperationItem } from "./OperationItem";

export function OperationsList() {
  return (
    <VStack spacing={16} modifiers={[padding({ bottom: 110 })]}>
      <VStack spacing={8} alignment="leading">
        <HStack modifiers={[padding({ horizontal: 20 })]}>
          <Text
            color={colors.primaryText}
            modifiers={[font({ weight: "bold", size: 22 })]}
          >
            Last operations
          </Text>
          <Spacer />
          <Button color={colors.tertiaryText} variant="glassProminent">
            <Text modifiers={[padding({ horizontal: 5 })]}>All</Text>
          </Button>
        </HStack>
        <Text
          modifiers={[padding({ horizontal: 20 })]}
          size={14}
          color={colors.secondaryText}
        >
          Yesterday
        </Text>
      </VStack>

      <VStack spacing={20}>
        {operations.map((op, idx) => (
          <OperationItem key={idx} {...op} />
        ))}
      </VStack>
    </VStack>
  );
}
