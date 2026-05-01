import { Link } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { XText } from "@/components/ui";
import { useTheme } from "@/design";

type NavItem = {
  href: "/looks" | "/settings";
  label: string;
};

const items: NavItem[] = [
  { href: "/looks", label: "Looks" },
  { href: "/settings", label: "Settings" }
];

export function FloatingNav() {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.pill
        }
      ]}
    >
      {items.map((item) => (
        <Link key={item.href} href={item.href} asChild>
          <Pressable style={styles.item}>
            <XText variant="caption" weight="500">
              {item.label}
            </XText>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: "center",
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: 4,
    padding: 4
  },
  item: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 16
  }
});
