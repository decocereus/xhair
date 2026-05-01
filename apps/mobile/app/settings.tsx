import { ScrollView, StyleSheet, View } from "react-native";
import { XButton, XScreen, XText } from "@/components/ui";
import { copy } from "@/config/copy";
import { themes, useTheme, useThemeController, type ThemeId } from "@/design";
import { FloatingNav } from "@/features/navigation/floating-nav";
import { useSession } from "@/features/session/session-provider";

const themeOptions = Object.keys(themes) as ThemeId[];

export default function SettingsScreen() {
  const theme = useTheme();
  const { themeId, setThemeId } = useThemeController();
  const { resetPreview, session } = useSession();

  return (
    <XScreen padded={false}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.content,
          {
            gap: theme.spacing.xl,
            padding: theme.spacing.xl,
            paddingTop: theme.spacing["3xl"]
          }
        ]}
      >
        <View style={styles.header}>
          <XText variant="caption" tone="muted">
            XHair
          </XText>
          <XText variant="hero">{copy.settings.title}</XText>
        </View>

        <View style={styles.section}>
          <XText variant="caption" tone="muted">
            Theme
          </XText>
          <View style={styles.themeRow}>
            {themeOptions.map((option) => (
              <XButton
                key={option}
                fullWidth={false}
                variant={option === themeId ? "primary" : "secondary"}
                onPress={() => setThemeId(option)}
                style={styles.themeButton}
              >
                {themes[option].name}
              </XButton>
            ))}
          </View>
        </View>

        <View style={[styles.rows, { borderColor: theme.colors.border }]}>
          <SettingsRow
            label={copy.settings.subscription}
            value={session.isPaid ? "Active" : "Locked"}
          />
          <SettingsRow label={copy.settings.support} value="Send note" />
          <SettingsRow
            label={copy.settings.deleteScan}
            value={session.scanCompleted ? "Ready" : "No scan"}
          />
        </View>

        <XButton variant="secondary" onPress={resetPreview}>
          Reset preview
        </XButton>

        <View style={styles.navSlot}>
          <FloatingNav />
        </View>
      </ScrollView>
    </XScreen>
  );
}

function SettingsRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <XText variant="label">{label}</XText>
      <XText variant="label" tone="muted" align="right">
        {value}
      </XText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingBottom: 28
  },
  header: {
    gap: 4
  },
  section: {
    gap: 10
  },
  themeRow: {
    flexDirection: "row",
    gap: 10
  },
  themeButton: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 10
  },
  rows: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 16,
    paddingVertical: 16
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  navSlot: {
    alignItems: "center"
  }
});
