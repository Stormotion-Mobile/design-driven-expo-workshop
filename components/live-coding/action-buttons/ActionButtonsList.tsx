import { actionButtons } from "@/constants/actionButtons";
import { Host, HStack } from "@expo/ui/swift-ui";
import { ActionButton } from "./ActionButton";

export function ActionButtonsList() {
  return (
    <Host style={{ height: 50, marginTop: 10 }}>
      <HStack spacing={14}>
        {actionButtons.map((btn, index) => (
          <ActionButton key={index} {...btn} />
        ))}
      </HStack>
    </Host>
  );
}
