import { useState } from "react";
import { useRouter } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { XButton, XScreen, XText } from "@/components/ui";
import { useTheme } from "@/design";
import { mockLooks } from "@/features/looks/mock-looks";
import { useSession } from "@/features/session/session-provider";

type Plan = "weekly" | "monthly";

export default function PaywallScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { unlockPreview } = useSession();
  const [plan, setPlan] = useState<Plan>("monthly");
  const bestLook = mockLooks[0];

  return (
    <XScreen padded={false} safe={false}>
      <ImageBackground
        source={bestLook.image}
        resizeMode="cover"
        style={styles.image}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.34)", "rgba(0,0,0,0.92)"]}
          locations={[0, 0.46, 1]}
          style={StyleSheet.absoluteFill}
        />

        <View
          style={[
            styles.lookBadge,
            {
              borderRadius: theme.radius.md,
              left: theme.spacing.xl,
              top: Math.max(insets.top + theme.spacing.lg, 64)
            }
          ]}
        >
          <XText variant="caption" tone="inverse" weight="600">
            {bestLook.name} · {bestLook.match}%
          </XText>
        </View>

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: receipt.paper,
              borderTopLeftRadius: theme.radius.lg,
              borderTopRightRadius: theme.radius.lg,
              gap: theme.spacing.md,
              padding: theme.spacing.xl,
              paddingBottom: Math.max(insets.bottom + theme.spacing.lg, 34)
            }
          ]}
        >
          <View style={styles.priceRow}>
            <View style={styles.titleBlock}>
              <XText variant="title" style={styles.ink}>
                Unlock these exact looks.
              </XText>
              <XText variant="caption" style={styles.inkMuted}>
                The preview set, full reports, export, share.
              </XText>
            </View>
            <XText variant="label" style={styles.ink} weight="600">
              {plan === "monthly" ? "$19" : "$7"}
            </XText>
          </View>

          <View
            style={[
              styles.planToggle,
              {
                backgroundColor: "rgba(0,0,0,0.06)",
                borderRadius: theme.radius.md,
                padding: theme.spacing.xs
              }
            ]}
          >
            <PlanButton active={plan === "weekly"} label="Weekly" onPress={() => setPlan("weekly")} />
            <PlanButton active={plan === "monthly"} label="Monthly" onPress={() => setPlan("monthly")} />
          </View>

          <View style={[styles.rows, { borderColor: "rgba(0,0,0,0.16)" }]}>
            <PaywallRow label="4 full-resolution looks" value="included" />
            <PaywallRow label="Barber proof sheet" value="included" />
            <PaywallRow label="Save and share" value="unlocked" />
          </View>

          <XButton
            contrast="inverse"
            onPress={() => {
              unlockPreview();
              router.replace("/looks");
            }}
          >
            Unlock
          </XButton>

          <XButton variant="ghost" contrast="inverse" onPress={() => undefined}>
            Restore purchase
          </XButton>
        </View>
      </ImageBackground>
    </XScreen>
  );
}

function PlanButton({
  active,
  label,
  onPress
}: {
  active: boolean;
  label: string;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.planButton,
        {
          backgroundColor: active ? "#070707" : "transparent",
          borderRadius: theme.radius.md
        }
      ]}
    >
      <XText
        variant="caption"
        style={{ color: active ? "#F7F7F4" : "#070707" }}
        weight={active ? "600" : "400"}
      >
        {label}
      </XText>
    </Pressable>
  );
}

function PaywallRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <XText variant="body" style={styles.inkMuted}>
        {label}
      </XText>
      <XText variant="body" style={styles.ink} weight="600">
        {value}
      </XText>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "flex-end"
  },
  lookBadge: {
    backgroundColor: "rgba(244,244,242,0.94)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: "absolute"
  },
  sheet: {},
  priceRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 14,
    justifyContent: "space-between"
  },
  titleBlock: {
    flex: 1,
    gap: 6
  },
  planToggle: {
    flexDirection: "row",
    gap: 4
  },
  planButton: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    minHeight: 38
  },
  rows: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
    paddingVertical: 12
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  ink: {
    color: "#070707"
  },
  inkMuted: {
    color: "#686864"
  }
});

const receipt = {
  paper: "#F4F4F2"
} as const;
