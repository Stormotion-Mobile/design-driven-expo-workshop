import { colors } from "@/constants/Colors";
import { ContentUnavailableView, Host } from "@expo/ui/swift-ui";
import { foregroundStyle, frame, padding } from "@expo/ui/swift-ui/modifiers";
import { GlassView } from "expo-glass-effect";
import { useContext } from "react";
import { AppContext } from "./liquid-glass/AppContext";
import { OperationsList } from "./live-coding/operations/OperationsList";

export default function Operations() {
  const { activeIndex } = useContext(AppContext)!;

  return (
    <GlassView
      glassEffectStyle="clear"
      style={{
        flex: 1,
        top: 50,
        borderRadius: 20,
        backgroundColor: colors.glassView,
      }}
    >
      <Host style={{ flex: 1 }}>
        {activeIndex !== 0 ? (
          <ContentUnavailableView
            modifiers={[
              frame({ width: 380 }),
              padding({ bottom: 100 }),
              foregroundStyle(colors.primaryText),
            ]}
            title="You have no transactions yet"
            systemImage="tray.fill"
            description="Once you start spending, your activity will show up here."
          />
        ) : (
          <OperationsList />
        )}
      </Host>
    </GlassView>
  );
}
