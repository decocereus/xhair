import type { PropsWithChildren } from "react";
import {
  ImageBackground,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/design";

type XImageSurfaceProps = PropsWithChildren<{
  source: ImageSourcePropType;
  overlay?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export function XImageSurface({
  source,
  overlay = true,
  style,
  children
}: XImageSurfaceProps) {
  const theme = useTheme();

  return (
    <ImageBackground
      source={source}
      resizeMode={theme.image.objectFit === "contain" ? "contain" : "cover"}
      style={[
        styles.root,
        {
          borderRadius: theme.radius[theme.image.cornerRadius],
          backgroundColor: theme.image.backgroundColor
        },
        style
      ]}
      imageStyle={{
        borderRadius: theme.radius[theme.image.cornerRadius]
      }}
    >
      {overlay ? (
        <LinearGradient
          colors={theme.image.overlayGradient}
          locations={[0, 0.48, 1]}
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      <View style={styles.content}>{children}</View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: "hidden"
  },
  content: {
    flex: 1
  }
});
