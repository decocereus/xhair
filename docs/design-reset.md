# XHair Visual Reset

## Problem

The current Expo mock is useful as a native scaffold, but it is not visually strong enough to become the product direction. It feels like a competent dark prototype: oversized title, repeated portrait, generic pill buttons, basic stacked flow, and not enough style-specific point of view.

XHair needs to feel like a premium style diagnostic that happens to use AI, not an AI hairstyle template.

## Inspiration Audit

### SSENSE

- Source: Mobbin / SSENSE iOS, App Store reference: https://apps.apple.com/us/app/ssense-shop-designer-fashion/id1418754101
- Useful screen/flow: product browsing and product detail.
- Borrow: stark black/white restraint, fashion-editorial pacing, large product imagery, sparse product metadata, confidence in empty space.
- Avoid: commerce catalog feeling, brand-first retail language, endless list/grid browsing.
- Informs: welcome, paid looks carousel, look detail.

### Sephora

- Source: Mobbin / Sephora iOS.
- Useful screen/flow: product detail, recommendations, beauty commerce paywall-adjacent merchandising.
- Borrow: beauty confidence, product/result proof, compact comparison rows, plain-language benefits.
- Avoid: promotional clutter, loyalty-program density, bright retail red/black energy.
- Informs: style profile reveal, preview results, paywall proof rows.

### VSCO

- Source: Mobbin / VSCO iOS.
- Useful screen/flow: camera/editor/gallery surfaces.
- Borrow: image-first interaction, quiet controls, creator-tool seriousness, bottom tool affordances.
- Avoid: filter-pack marketplace feel, overly gray creator network UI.
- Informs: scan capture, generated gallery, look detail actions.

### Apple Photos

- Source: iOS system reference.
- Useful screen/flow: photo viewer, edit controls, share sheet mental model.
- Borrow: full-bleed image viewer, bottom action bar, thumbnail/scrubber possibility, direct manipulation.
- Avoid: generic system clone, too many visible controls at once.
- Informs: paid look detail, share/export, gallery.

### Lightroom Mobile / Darkroom

- Source: iOS photo editor pattern reference.
- Useful screen/flow: pro editor controls, histogram/metadata restraint, before/after comparison.
- Borrow: professional image treatment, compact numeric trust signals, bottom rail interactions.
- Avoid: exposing technical edit controls, intimidating pro-photography vocabulary.
- Informs: look report overlay, score/proof system, style profile confidence.

### Stake

- Source: Mobbin / Stake-style finance reference from earlier pass.
- Useful screen/flow: stark metrics, premium transaction/report language.
- Borrow: compact financial confidence, receipt-like rows, black/white contrast, hard conversion surface.
- Avoid: dashboard composition, charts, investment-app seriousness.
- Informs: paywall, style profile, report metrics.

### Not Boring Camera

- Source: iOS camera app reference from earlier pass.
- Useful screen/flow: energetic capture flow.
- Borrow: guided capture rhythm, playful but precise prompts, tactile transitions.
- Avoid: novelty UI that fights camera clarity.
- Informs: scan setup, guided video capture, generation reveal.

### How We Feel

- Source: iOS mood/progress app reference from earlier pass.
- Useful screen/flow: circular moments, calm black base, emotional rating states.
- Borrow: single focused progress/rating moment, soft reveal pacing.
- Avoid: wellness beige softness, gentle journaling tone.
- Informs: style profile reveal, generation progress, report score.

## Three Possible Directions

### 1. Obsidian Editorial

Black photographic base, fashion-magazine composition, large but sharper type, full-bleed imagery, minimal chrome, proof rows used sparingly.

Good for: premium feel, image-first trust, paid gallery.

Risk: can become too cold or too samey if every screen is black image plus white text.

### 2. Chrome Receipt

White/near-white transactional surfaces, black typography, receipt-like proof rows, hard paywall logic, compact comparison.

Good for: paywall, profile proof, report/share credibility.

Risk: can feel like a SaaS invoice if used everywhere.

### 3. After Party

Dark base with flash photography energy, club/fashion editorial looseness, playful scan copy, stronger motion moments.

Good for: viral share, onboarding energy, generation reveal.

Risk: can tip into gimmick and reduce trust for payment.

## Recommended Direction

Use **Obsidian Editorial as the base**, with **Chrome Receipt as the proof/payment layer** and a tiny amount of **After Party in motion/copy**.

This gives XHair a clear system:

- Image surfaces are editorial and immersive.
- Proof surfaces are receipt-like and brutally clear.
- Report moments can be playful without making the whole app goofy.
- Payment feels like unlocking the exact result, not buying a vague AI subscription.

## Reject

- Generic dark SaaS cards.
- Rounded card stacks as the main layout.
- Giant pill buttons everywhere.
- Purple/blue AI gradients.
- Beige wellness styling.
- Clinical face-analysis language.
- Fake Face ID or biometric language.
- Dashboards, charts, account home screens.
- Repeated identical generated image crops across all looks.
- Over-explaining how the app works inside the UI.

## New Visual Rules

### Type

- Use a sharper editorial grotesk or neo-grotesk direction.
- Keep display type rarer and smaller than current mocks.
- Prefer tight two-line statements over giant hero slogans.
- Use receipt/proof rows for specific facts, not paragraphs.

### Color

- Base: near-black `#050505`.
- Primary text: warm white `#F4F1EA`.
- Muted text: cool gray `#9A9A9A`.
- Proof sheet: off-white `#F2F0EA`.
- Ink: near-black `#080808`.
- Accent: restrained toxic-lime or flash-white only for one score/action state, never as a gradient theme.

### Image Treatment

- Use full-bleed portrait/image areas whenever possible.
- Avoid framed cards unless the user is comparing multiple looks.
- Use hard editorial crops, not centered template crops on every screen.
- Overlay text only where contrast is controlled.
- Do not make the face look morphed, filtered, or celebrity-like.

### Buttons

- Fewer pills.
- Primary actions can be full-width, but should not dominate every screen.
- Secondary actions should be quiet text or compact icon/text.
- Bottom actions belong near the thumb zone on capture/detail screens.

### Layout

- Welcome should feel like entering a camera/style tool, not reading a landing page.
- Scan should be full camera with minimal prompt chrome.
- Profile reveal should feel like a private verdict, not a results dashboard.
- Preview should show four ranked looks with desirable imagery before paywall.
- Paywall should be a proof sheet attached to the exact preview image.
- Paid gallery should be a vertical image carousel, not a dashboard.

## Five-Screen Reset Target

### 1. Welcome / Scan Entry

- Full-bleed editorial crop.
- Small XHair wordmark.
- Short headline: "Find the cut that actually works."
- One compact proof row: "4 looks / private scan / barber-ready".
- Primary action: "Start style scan".

### 2. Scan Setup + Capture

- Setup: image-backed instruction with two or three terse constraints.
- Capture: full camera, bottom prompt, progress ticks, no fake biometric rings.
- Copy tone: direct, lightly playful.

### 3. Style Profile Reveal

- Receipt-like proof layer on dark background.
- Show 3-4 useful profile facts.
- One strong verdict line.
- No clinical measurement dump.

### 4. Preview Results

- Four ranked looks.
- First look gets large editorial treatment.
- Other looks appear as partial vertical stack or thumbnail rail.
- Locked actions are visible but disabled until paywall.

### 5. Paywall

- Exact selected look remains visible behind/above.
- Off-white proof sheet from bottom.
- Weekly/monthly plan toggle.
- Copy: "Unlock these exact looks."
- Visible restore.
- No trial promise unless real.

## Implementation Implication

Do not keep polishing the current UI. The next app pass should replace the welcome, permission, scan, profile, preview, and paywall screens against this reset. Keep the existing Expo Router structure and theme variables, but treat current screen layouts as disposable.
