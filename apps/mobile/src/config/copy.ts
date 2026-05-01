export const copy = {
  profileReveal: {
    eyebrow: "Style profile",
    title: "Good news. The crop lane is real.",
    body: "Your scan points toward compact texture, low visual bulk on the sides, and a clean hairline shape. Nothing clinical. Just useful.",
    bullets: [
      ["Best silhouette", "shorter sides, soft height"],
      ["Hair reality", "texture does the work"],
      ["Avoid", "heavy fringe"]
    ]
  },
  settings: {
    title: "Settings",
    support: "Support",
    subscription: "Subscription",
    deleteScan: "Delete scan data"
  },
  scan: {
    setup: {
      eyebrow: "Style scan",
      title: "Good light. Plain background. Zero bathroom mirror energy.",
      body: "We use a short guided video to understand hair shape, face framing, and angles. Private by default, deleted when you reset.",
      primaryAction: "Start camera",
      secondaryAction: "I’ll do this later"
    },
    steps: [
      "Face forward.",
      "Turn left.",
      "Back to center.",
      "Turn right.",
      "Lift slightly."
    ]
  }
} as const;
