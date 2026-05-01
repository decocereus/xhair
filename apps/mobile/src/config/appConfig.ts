export type AppConfig = {
  onboardingPreviewCount: number;
  previewSessionExpiryHours: number;
  activeTheme: "obsidianProof" | "chromeReceipt";
  paywall: {
    defaultOffer: {
      products: Array<"weekly" | "monthly">;
      preselectedProduct: "weekly" | "monthly";
    };
    copyVariant: "native-proof";
    legalCopyVariant: "minimal";
  };
};

export const appConfig: AppConfig = {
  onboardingPreviewCount: 4,
  previewSessionExpiryHours: 6,
  activeTheme: "obsidianProof",
  paywall: {
    defaultOffer: {
      products: ["weekly", "monthly"],
      preselectedProduct: "monthly"
    },
    copyVariant: "native-proof",
    legalCopyVariant: "minimal"
  }
};
