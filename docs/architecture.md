# XHair Architecture

## Goals

The architecture should support an iOS-first paid app with real AI image generation, private image storage, strong identity preservation, and a premium mobile experience.

Primary goals:

- ship iOS first while keeping cross-platform React Native structure possible
- avoid fake product flows and avoid tech debt
- keep user images private
- keep AI providers swappable without overbuilding
- enforce subscription access server-side
- support temporary anonymous preview sessions
- support future style profile versions, references, barber briefs, and themes

## Recommended Stack

- React Native with Expo
- Expo development client / prebuild from day one
- TypeScript
- Expo Router
- Convex for backend functions, data, sessions, jobs, and subscriptions
- Cloudflare R2 for all image/video assets
- RevenueCat for App Store subscription products and entitlements
- OpenAI `gpt-image-2` for image generation
- OpenAI multimodal/structured outputs for style profile, planning, reporting, and evaluation unless a better provider proves necessary
- Reanimated, Gesture Handler, and Haptics for the mobile experience
- A small native iOS module for screenshot/capture protection
- Expo Camera first, with a custom native camera path only if scan UX needs it

No React Query is needed for server state because Convex subscriptions cover it. Use a small local state library only for ephemeral UI/session state if needed.

## Repo Shape

Recommended initial shape:

```txt
apps/mobile/
  app/
    (onboarding)/
    (auth)/
    (paid)/
  src/
    ai/
    components/
    config/
      themes.ts
      copy.ts
      limits.ts
    features/
      scan/
      looks/
      profile/
      paywall/
      settings/
    lib/
      convex.ts
      revenuecat.ts
      r2.ts
    native/
      screenshotProtection/
convex/
  schema.ts
  auth.ts
  previewSessions.ts
  styleProfiles.ts
  looks.ts
  variants.ts
  generationJobs.ts
  entitlements.ts
  r2.ts
packages/
  shared/
    src/
      types/
        report.ts
        styleProfile.ts
        look.ts
```

This can be adjusted during scaffold, but shared types should exist early so the mobile app and backend do not drift.

## Domain Model

### PreviewSession

Temporary anonymous onboarding container.

Responsibilities:

- tracks device/session/IP rate limiting metadata
- owns temporary scan assets
- owns temporary generated onboarding looks before unlock
- expires after 6-12 hours, default 6 hours
- can resume after crash within same session
- can be attached to an account only after login/payment succeeds

### Account / User

Email OTP identity.

Responsibilities:

- owns permanent style profiles, looks, variants, feedback
- links to RevenueCat customer identity
- supports delete account

No Google auth V0. No Sign in with Apple V0 unless a future social-login decision requires it.

### StyleProfile

Versioned analysis of the user's scan and constraints.

Responsibilities:

- stores scan source references
- stores structured analysis
- stores generation constraints
- stores partial user-visible profile
- supports rescan by creating a new version

Never silently overwrite old profile versions. Existing looks stay tied to the profile version that produced them.

### Look

A hairstyle concept.

Responsibilities:

- belongs to a style profile version
- has a user-facing name
- has category/internal role
- has report/ranking data
- has one or more variants
- can be favorited, disliked, or deleted

Onboarding creates four Looks with one Variant each.

### Variant

One generated image for a Look.

Responsibilities:

- stores private R2 key
- stores identity QA status
- stores generation metadata
- can receive "does not look like me" feedback
- can be exported/shared by active subscribers

"Enhance this look" creates a new Variant under the same Look. "Generate new styles" creates new Looks.

### GenerationJob

Internal async process record.

Responsibilities:

- tracks job type
- tracks input profile/look/reference ids
- tracks provider/model/config
- tracks status, retries, costs, and failure metadata
- creates or updates Looks/Variants after successful completion

Generation is an internal process, not the user-facing product object.

### Feedback

Signals for future recommendations.

Responsibilities:

- look-level feedback: favorite, dislike, too boring, too much
- variant-level feedback: does not look like me
- improves future generations in V0

### Entitlement

Server-side subscription state.

Responsibilities:

- mirrors/validates RevenueCat entitlement state
- gates generation, export, share, and save actions
- supports lapsed states

## R2 Asset Strategy

All assets are private R2 objects. Access is via signed URLs only.

Asset classes:

- raw scan video: temporary; delete after successful frame extraction/profile processing
- extracted scan frames: retained until user deletes scan/profile
- anonymous preview generated images: temporary; session-bound
- paid library generated images: account-bound
- exported/share images: account-bound unless future public share pages are added

Signed URLs:

- short-lived
- never logged
- never exposed outside intended client response
- generated by backend only after access checks

Future public web share pages may use public or longer-lived assets, but that is not V0.

## Auth Flow

V0 uses email OTP.

Flow:

1. User completes anonymous onboarding preview.
2. User sees paywall and prices.
3. User taps plan.
4. App starts email OTP login.
5. User verifies OTP.
6. App resumes selected plan purchase.
7. RevenueCat completes App Store purchase.
8. Server verifies entitlement.
9. PreviewSession is attached to account and looks are persisted.

When the token expires later, the user sees a sign-in screen and logs in with email OTP.

## Payment Flow

Apple App Store payments are used for iOS subscriptions. RevenueCat wraps StoreKit products and entitlement state.

Products:

- weekly subscription
- monthly subscription
- same feature set

V0 does not include:

- free trial
- lifetime purchase
- multiple tiers
- credits

Cheaper rejection offers should be configurable, but they do not need to ship in the first baseline if the paywall is not ready for experimentation.

Server-side entitlement verification gates:

- saving preview results
- generating new looks
- exporting
- sharing
- generating variations

Past library viewing can remain available after lapse. Premium actions require active subscription.

## AI Pipeline

Use a small set of service boundaries rather than one giant generation function.

### StyleProfileService

Input:

- extracted scan frames
- optional user preferences
- beard preference
- constraints/concerns

Output:

- strict structured profile JSON
- partial user-visible profile
- generation constraints

Start as one multimodal structured call. Split into specialized calls only if quality requires it.

### LookPlanningService

Input:

- style profile
- onboarding roles or user prompt
- feedback history

Output:

- structured look plans
- internal roles
- constraints for each look
- generation prompt slots

Prompting is template-assisted. The AI fills structured slots, while templates enforce identity preservation, tone, and product taste.

### ImageGenerationService

Input:

- scan anchor images
- look plan
- identity preservation policy
- provider config

Output:

- generated image assets
- R2 object keys
- model metadata

Start with `gpt-image-2`. Keep provider config swappable, but do not run multiple active image providers in V0 unless necessary.

### IdentityQualityService

Input:

- original scan anchors
- generated variant image
- hard identity policy

Output:

- pass/fail
- reasons
- retry guidance

V0 uses a structured AI evaluator call. Add CV/embedding checks later only if identity drift is common. If embeddings are used, treat them as sensitive and avoid storing them long-term unless absolutely necessary.

### LookReportService

Input:

- style profile
- look plan
- generated variant
- ranking context

Output:

- report JSON
- ranking
- one-line explanation
- share layout suggestion

Report language is hybrid: structured AI output plus tone constraints and banned-phrase cleanup.

## Generation Behavior

Onboarding:

- generate four Looks in parallel with queue limits
- each Look gets one Variant
- retry identity failures quietly up to a small configured limit
- never show failed identity outputs
- target under 60 seconds, tolerate up to 90 seconds if the reveal feels premium

Paid:

- "Generate new styles" creates new Looks
- "Enhance this look" creates Variants under the same Look
- future references create reference-grounded Looks

No user-face output caching. Cache only non-personal config/model metadata.

## Report Contract

Recommended shape:

```ts
type LookReport = {
  lookName: string;
  rank?: number;
  winnerReason?: string;
  primaryVerdict: {
    label: string;
    score?: number;
    confidence: "low" | "medium" | "high";
  };
  visibleMetrics: Array<{
    key:
      | "pull_off_probability"
      | "maintenance_debt"
      | "real_life_accuracy"
      | "barber_difficulty"
      | "delusion_gap"
      | "face_fit"
      | "hair_reality";
    label: string;
    value: string;
    tone: "positive" | "neutral" | "warning" | "spicy";
  }>;
  oneLineRead: string;
  cautions: string[];
  shareLayout: "editorial" | "receipt" | "warning" | "clean";
};
```

The UI should treat this as structured overlay data, not a paragraph report.

## Config

Do not hardcode business limits.

Recommended config:

```ts
type AppConfig = {
  onboardingPreviewCount: number;
  previewSessionExpiryHours: number;
  weeklyGenerationLimit: number;
  monthlyGenerationLimit: number;
  barberBriefLimit?: number;
  maxReferenceImages: number;
  modelProvider: string;
  modelName: string;
  identityRetryLimit: number;
  qualityGateThresholds: Record<string, unknown>;
  paywall: {
    defaultOffer: {
      products: Array<"weekly" | "monthly">;
      preselectedProduct: "weekly" | "monthly";
    };
    rejectionOffer?: {
      enabled: boolean;
      trigger: "close" | "second_close" | "inactive_return";
      products: string[];
      copyVariant: string;
    };
    copyVariant: string;
    legalCopyVariant: string;
  };
};
```

Provider config should allow swapping image/text providers without changing feature code, but V0 should not over-abstract into unused provider complexity.

## Mobile App Architecture

### Navigation

Use Expo Router.

Recommended routes:

```txt
/onboarding
/onboarding/scan
/onboarding/profile
/onboarding/previews
/auth/email
/paywall
/looks
/looks/[lookId]
/generate
/profile
/settings
```

### Main Surfaces

- Scan/Profile
- Generate
- Looks Carousel
- Look Detail
- Settings

The app should not have a generic dashboard.

### State

- Convex for server state and job subscriptions
- local ephemeral state for scan UI, navigation transitions, selected plan, temporary UI choices
- RevenueCat client state for paywall UI only
- server entitlement for actual gated actions

### Theming

The app should be themeable, premium, and minimal.

Theme controls:

- background
- foreground
- muted text
- accent
- danger/warning/positive
- overlay treatment
- report layout style
- font pairing
- blur/noise level
- nav style
- scan mesh style

Initial visual directions for generated image mocks:

- Obsidian Editorial
- Chrome Receipt
- Afterparty Tabloid

These are design exploration directions, not implementation themes that must all ship.

## Screenshot / Capture Protection

Locked onboarding preview surfaces should use a native iOS protection pattern so capture paths show a blocked/protected surface instead of the real preview when feasible.

The app should also respond to screen capture/recording states by hiding or replacing sensitive preview content.

Important architectural note:

- screenshot/capture protection is a product gate for locked previews
- it should be implemented early to validate feasibility
- it should not be the only security boundary
- the app must still avoid permanent account attachment, downloads, exports, and share access before payment

Paid users can screenshot/download/export according to entitlement rules.

## Security / Privacy Hygiene

V0 hygiene:

- no signed URLs in logs
- no raw face data in logs
- no raw personal prompts in logs
- private R2 by default
- short-lived signed URLs
- delete account in settings
- delete scan data in settings
- generated images deletable separately
- avoid under-13 users

No admin surface V0.

## Implementation Milestones

### Milestone 1: Docs And Design Direction

- product spec
- architecture doc
- generated image mocks for design language
- chosen design direction
- initial tokens/theme plan

### Milestone 2: Scaffold

- Expo app with dev client/prebuild
- Convex setup
- shared types
- R2 integration skeleton
- RevenueCat skeleton
- typed config

### Milestone 3: Native Feasibility

- screenshot/capture protection module
- protected preview proof
- camera scan feasibility with Expo Camera
- decision on custom native camera if needed

### Milestone 4: Real AI Vertical Slice

- video scan capture
- frame extraction
- R2 upload
- style profile generation
- four real look generations
- identity evaluator
- report generation
- protected preview display

### Milestone 5: Payment Unlock

- paywall UI
- email OTP login
- RevenueCat sandbox products
- server-side entitlement verification
- attach PreviewSession to account
- Looks Carousel

### Milestone 6: Polish And TestFlight

- usage limits
- settings
- support form
- deletion flows
- analytics
- App Review notes
- TestFlight build

## Image Mock Plan

Image mocks are static generated iPhone app-screen concepts used to decide design language, UX feel, color, typography, and overlay composition before implementation.

They are not fake product behavior and should not become app fixtures.

Recommended mock screens:

- onboarding scan
- style profile reveal
- preview results / paywall transition
- paywall
- paid Looks Carousel
- Look Detail / report overlay
- generated share image

Recommended mock format:

- portrait iPhone app screens
- realistic generated human/hairstyle examples
- full-bleed image surfaces
- minimal premium UI chrome
- report overlays that can become real design tokens

