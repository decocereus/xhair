import { StyleSheet, View } from "react-native";
import { useTheme } from "@/design";

type ScanProgressProps = {
  step: number;
  total: number;
};

export function ScanProgress({ step, total }: ScanProgressProps) {
  const theme = useTheme();

  return (
    <View style={styles.root}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            {
              backgroundColor:
                index <= step ? theme.colors.accent : theme.colors.border
            }
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    gap: 6
  },
  segment: {
    flex: 1,
    height: 3
  }
});
