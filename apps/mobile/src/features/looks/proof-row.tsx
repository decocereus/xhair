import { StyleSheet, View } from "react-native";
import { XText } from "@/components/ui";

type ProofRowProps = {
  label: string;
  value: string;
  labelTone?: "default" | "muted" | "faint" | "inverse" | "accent" | "danger";
  valueTone?: "default" | "muted" | "faint" | "inverse" | "accent" | "danger";
};

export function ProofRow({
  label,
  value,
  labelTone = "muted",
  valueTone = "default"
}: ProofRowProps) {
  return (
    <View style={styles.row}>
      <XText variant="label" tone={labelTone}>
        {label}
      </XText>
      <XText variant="label" tone={valueTone} align="right" weight="500">
        {value}
      </XText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  }
});
