# XHair Product Spec

## Purpose

XHair is the working codename for an iOS-first style scan app that helps users discover hairstyle changes that actually fit their face, current hair, and personal constraints.

The app should feel like a premium style diagnostic with a playful edge, not a generic AI hairstyle toy. It starts with hair, but the broader product direction can expand into style recommendations, barber handoff tools, event looks, and possibly outfit/closet intelligence later.

The launch product should be useful enough to pay for and fun enough to share.

## Product Positioning

- Public positioning: style scan and hairstyle recommendations.
- Internal launch wedge: men-first output quality and product assumptions.
- Public copy should stay gender-flexible unless a screen specifically needs a gendered path.
- The product name is not decided. `XHair` is only the repo/codename.
- The product should not be marketed as a Face ID-like biometric product.
- The scan may feel premium and guided, but language should be "Style Scan", "style profile", "look", and "hairstyle recommendations".

## Core Promise

The user completes a guided video Style Scan. The app builds a private style profile, generates four ranked hairstyle looks, and shows the user what they could look like with each one. To save, export, generate more, or keep the results, the user must subscribe.

The product is paid from the start. There is no general free tier.

## V0 Experience

### 1. Onboarding

The onboarding flow should feel cinematic, minimal, and precise.

Flow:

1. Welcome / start Style Scan.
2. Lightweight pre-scan language: "Your scan is used to build your style profile."
3. Guided video Style Scan.
4. Optional preferences.
5. Partial style profile reveal.
6. Generate four preview looks.
7. Show full preview results.
8. Paywall.
9. Email OTP login only after the user selects a plan.
10. RevenueCat purchase.
11. Unlock exact previews into the paid gallery.

The app should not require login before the user has seen preview value. The paywall appears first, with prices visible. When the user taps a plan, the app asks for email OTP, returns to the selected plan, then starts the purchase.

### 2. Style Scan

Capture should be video-based.

Recommended scan sequence:

- Front hold.
- Slowly turn left.
- Return center.
- Slowly turn right.
- Slight up/down tilt for hairline and top coverage.
- Optional extra back/crown capture only if needed later.

The app should extract useful frames from the video. Raw video should be deleted after successful processing; extracted frames and the style profile can be retained.

Upload from photo library is not part of the core onboarding path. It can be a fallback when camera permissions fail or scan capture fails.

### 3. Optional Preferences

Prompting is optional, not required.

Potential questions:

- "Anything you are trying to avoid or pull off?"
- Practical constraints:
  - keep length
  - open to shorter
  - grow it out
  - low maintenance
  - respect thinning
- Beard preference:
  - keep it
  - improve it
  - do not touch it
  - show options
- Optional hair concerns, phrased gently.

Hair type should be inferred first and corrected later if needed.

### 4. Style Profile

The style profile is generated from the scan and preference inputs.

It should be partially visible before the paywall to increase trust and desire. Do not expose a clinical dump of measurements. Show only the parts that are useful or interesting to the user.

Potential visible profile elements:

- face-shape direction
- best silhouette direction
- current hair constraints
- hair density confidence
- beard/hair pairing notes
- avoid zone

The full internal profile can include more analysis, constraints, and prompt inputs.

### 5. Onboarding Looks

Onboarding generates four Looks. Each Look represents a distinct hairstyle concept and starts with one Variant image.

Internal look roles:

- realistic upgrade
- sharper/social look
- bold transformation
- grow-into-this

These role names are internal only. User-facing look names should be tasteful and short, such as "Low Taper Crop", not cringe or overly macho.

The four looks should be ranked explicitly. A risky look is allowed to rank first if it genuinely works.

### 6. Preview Results

Onboarding previews are shown normally and should look excellent. Do not watermark or intentionally degrade them.

Before payment:

- no download
- no export
- no share
- no saving to permanent library
- screenshot/capture protection on the locked preview surface

If the user closes the app before login/payment, the UX can treat the preview as lost. The backend may keep a temporary preview session for crash recovery and cleanup.

### 7. Paywall

Revenue model:

- subscription only for V0
- one feature tier
- weekly and monthly plans
- no free trial initially
- no lifetime purchase
- cheaper rejection offer should be configurable later

The paywall should feel like it unlocks the exact preview looks the user just saw.

Paywall sequence:

1. User views preview results.
2. Paywall appears with weekly/monthly prices.
3. User selects plan.
4. Email OTP login.
5. Return to selected plan.
6. Start App Store purchase through RevenueCat.
7. Unlock previews and reports.

Restore purchases must be visible.

### 8. Paid Home

The paid home screen is a vertical Looks Carousel, not a dashboard.

Behavior:

- vertical full-bleed carousel of generated looks
- tap to open Look Detail
- long press for quick actions
- floating compact nav for main surfaces
- latest sort by default
- subtle badges for favorites/top-ranked looks

Quick actions:

- export
- share
- generate variation
- favorite/unfavorite
- dislike
- does not look like me
- delete

### 9. Look Detail

Look Detail should be image-first and visually overlaid, not text-heavy.

It should show:

- generated image
- look name
- rank when relevant
- primary verdict
- compact report metrics
- one-line explanation
- export/share actions for paid users
- feedback actions

Raw prompts should not be visible. A polished "style recipe" can exist experimentally, but it should not become central. If it feels boring or generic, remove it.

### 10. Report And Viral Share

The report is the viral product layer. It should feel editorial, structured, and smart, with playful snark only when earned.

Primary score concept for now:

- Pull-Off Probability

This name may change. Display format is not decided. It may be a label, meter, score, or percent depending on design tests.

Conditional metrics:

- Maintenance Debt
- Real-Life Accuracy
- Barber Difficulty
- Delusion Gap
- Face Fit
- Hair Reality

Delusion Gap appears only when relevant. Snark appears only when the situation calls for it. There is no user-facing "roast mode"; the product has one coherent tone.

The generated share image should overlay a playful report design on top of the generated look. Different report/share layouts can be selected based on the report content.

### 11. Feedback

Feedback is lightweight and optional.

Supported V0 signals:

- favorite
- dislike
- does not look like me
- too boring
- too much

Feedback improves future generations in V0. It should not live-rerank existing looks.

### 12. Generate More

Paid users can generate more looks from the app.

Prompting should remain optional:

- The default action is a simple generate/new styles button.
- Users may add a free-text instruction if they want.
- Later, users can add reference images after paywall.

Paid usage limits should be enforced server-side and configurable.

### 13. Settings

V0 settings should include:

- account
- subscription management
- usage shown softly
- update Style Scan
- delete scan data
- delete generated images
- delete account
- support/contact/feedback form

Deleting scan data means the user must rescan to generate new looks. Existing generated looks should remain unless the user deletes them or deletes the account.

Changing email is not V0.

## Identity And Image Quality Rules

This is a hard product requirement: the user's face must not morph.

Allowed changes:

- hairstyle
- hair length
- hair volume
- hair texture/styling
- hair color when requested or relevant
- lighting/background/editorial context within reason
- pose only when creating variants/editorial shots

Disallowed changes:

- face identity
- skin
- jawline
- nose
- eyes
- body shape
- age
- ethnicity
- beard unless requested
- permanent facial features

Onboarding generations should preserve the same or a nearby pose to establish trust. Later variants can experiment with different poses, but the face and body identity must still belong to the user.

Failed identity checks should be retried quietly. Users should only see approved results.

## Data And Access Rules

Asset storage is private R2 from day one. Convex stores metadata, jobs, session state, profile state, and app records.

Preview sessions:

- anonymous and temporary
- rate-limited by device and IP
- require a fresh scan for each anonymous onboarding attempt
- expire in 6-12 hours, default 6 hours
- can resume after a crash within the same session
- are not attached to a permanent user account unless login/payment succeeds

Paid library:

- account-bound
- private R2 signed URLs
- viewable after subscription lapse
- export/share/generate requires active subscription

Original scans:

- raw video deleted after successful processing
- extracted frames retained until user deletes scan/profile
- style profile versioned
- update Style Scan creates a new profile version
- old looks remain tied to the profile version that generated them

Admin tooling is not part of V0. The operator can inspect Convex/R2 directly if needed. The product should still avoid leaking signed URLs, face data, or raw personal prompts into logs.

## Subscription And App Store

The App Store payment system is required for in-app digital subscriptions on iOS. RevenueCat wraps StoreKit/App Store subscriptions and manages entitlements.

Apple Small Business Program enrollment should happen before launch if eligible, so Apple commission is reduced from the standard rate.

RevenueCat is used for:

- product offerings
- purchases
- restore purchases
- entitlement state

Convex/server code is the authority for generation/export access. The client can use RevenueCat state for UI, but server-side entitlement verification gates real actions.

## Analytics

Analytics should be lean in TestFlight and V0.

Suggested events:

- onboarding_started
- scan_started
- scan_completed
- scan_failed
- profile_generated
- preview_generation_started
- preview_generation_completed
- identity_quality_failed
- preview_viewed
- paywall_viewed
- plan_selected
- otp_started
- otp_completed
- purchase_started
- purchase_completed
- purchase_failed
- look_favorited
- look_feedback_submitted
- export_started
- generation_limit_hit

Do not log signed URLs, raw personal prompts, raw face data, or full style profile payloads.

## App Review And Compliance

V0 should avoid NSFW/body transformation features.

Privacy labels must accurately disclose face/body/photo data handling.

Terms/privacy acceptance is required before scan because scan happens before login. Keep the language lightweight and non-scary.

Avoid under-13 users. Add an age gate if needed.

App Review should receive:

- demo account or clear review notes
- sandbox IAP setup
- explanation of subscription flow
- no custom payment bypass

## V1 Roadmap

These are promising but not V0.

### Barber Brief

A paid feature where the user picks a look and the app generates a barber-ready handoff.

Recommended V1 shape:

- front view
- left side
- right side
- back
- top/crown
- 3/4 hero angle
- length targets
- fade/taper notes
- texture notes
- styling product guidance
- what to ask for
- what not to ask for
- maintenance difficulty
- clean barber mode with bright, swipeable views

Do not start with true interactive 3D reconstruction. First solve the real user/barber problem with multi-angle generated guidance. True 3D or turntable can come later only if quality is strong enough.

### References

After paywall, users can upload celebrity/TikTok/reference looks and generate their version.

Reference flows need proper discussion before implementation:

- how many references
- copyright/likeness boundaries
- how to avoid copying another person's face
- how to detect unrealistic references
- how Delusion Gap should work

### Event Looks

Generate looks for contexts such as date, wedding, interview, vacation, party, or daily life.

Needs discussion before implementation:

- whether events are presets or free text
- how to avoid generic vibe buttons
- how to keep output grounded in user's hair reality

### Hair Growth Tracker

Track current hair length and suggest what the user can do today versus grow into.

Needs discussion before implementation, especially around thinning/balding sensitivity and avoiding confusion.

### Outfit / Closet Expansion

The broader style profile could power outfit suggestions, closet tracking, and day-based recommendations.

This may become a separate app or an expansion of the same app. Needs a proper product discussion before implementation.

### Adaptive Themes And Copy

The app should be architected for theme/copy variation by gender or audience later, but V0 should not overbuild this. Keep a typed local config and avoid hardcoded copy scattered through components.

## Explicitly Rejected Or Deferred

- No Google login V0.
- No Sign in with Apple V0 unless required later by adding other social login.
- No free tier.
- No fake product placeholder image flow.
- No generic dashboard.
- No public web share pages V0.
- No true 3D V0.
- No reference upload V0.
- No hair growth tracker V0.
- No multiple feature tiers V0.
- No lifetime purchase V0.
- No raw prompt visibility.
- No user-facing roast mode.
- No admin tool V0.

## Open Questions

- Final consumer app name.
- Final visual direction, colors, and typography.
- Final Pull-Off Probability display format.
- Exact weekly/monthly pricing.
- Whether to ask gender in onboarding.
- Whether cheaper rejection offers ship in V0 or are only config-ready.
- Exact paid generation allowance.
- Exact screenshot/capture protection implementation details after native feasibility testing.
- Whether support form sends to email, database, or a helpdesk service.

