# CareBridge — Design

## Identity (written before coding)

"Care circle." Calm, warm, family-first. Families caring for an ageing parent coordinate together without chaos.

- **Layout structure:** HUB GRID home — greeting, a card-stack hero showing today's next task on top, a big today-progress number, then a 2-column grid of feature tiles (Tasks / Notes / Family / Summary). No listing board, no search-first home.
- **Navigation pattern:** NO bottom tab bar. Inner screens use a top header with a back button plus a horizontal hub chip row (Home / Tasks / Notes / Family / Summary / Settings).
- **Hero treatment:** card-stack hero — three stacked care cards fanned behind each other, the top card showing today's next task.
- **Card shapes:** 26px radius cards; plum-tinted glass two-layer where glass is used (outer shadow view + inner overflow-hidden BlurView clip).
- **Display font:** Montserrat 700/800 via @expo-google-fonts/montserrat — a new family for this app.
- **Palette:** deep plum primary #5B2A86, warm peach accent #FF9E7D, lavender mist ground #F7F3FF, ink #241433.
- **Refresh motif:** a care circle that closes — a ring arc that fills as you pull / tap refresh (CareCircle component). Header refresh button on web. No stock spinner.
- **Buttons:** primary plum gradient + soft plum glow, spring press to 0.95 with haptics; chips pop on select; BouncingDots loading.

## Distinctness vs the previous app (RescuePlate)

| Aspect | RescuePlate (previous) | CareBridge |
| --- | --- | --- |
| Ground / primary | cream #FFF8EC / raspberry #9D174D + lime | lavender mist #F7F3FF / plum #5B2A86 + peach #FF9E7D |
| Display font | Lexend | Montserrat |
| Home structure | typographic hero + impact strip + category chips + listing board | hub grid + card-stack hero + progress number |
| Navigation | flat white bottom tab bar, labelled tabs | NO bottom tab bar; hub grid + top header + hub chip row |
| Hero | big Lexend headline, no graphic hero | fanned card stack, next task on top |
| Refresh motif | shopping basket filling with lime | care circle ring arc closing |
| Cards | white cards 28px, coloured category band | plum-tinted glass cards, 26px |

No shared home structure, no shared navigation chrome, no shared display font. Pass.

## Tokens

All tokens live in lib/theme.ts only: palette above; spacing 4/8/16/24/32/48; radii card 26, sheet 36, pill 999, input 22; type scale display 36/50, title 24, subtitle 17, body 15, caption 12, label 11; shadows card/glow (plum)/float. Components in components/ui.tsx: GlassCard, PrimaryButton, GhostButton, Chip, Field, BouncingDots, DemoBadge, LiveBadge, CareCircle, HubHeader, HubChips.

## Screen inventory and flow

1. **Welcome** (gate): CareCircle mark, headline, exactly four options — Continue with Google; Create account (name + email + password + confirm, match check); Log in (email/password + Forgot password reset email); Continue without an account (guest, per visit only). Disclaimer shown.
2. **Hub home** (`/`): greeting, card-stack next task, today progress big number (done of total), 2-column hub tiles to Tasks / Notes / Family / Summary, plus Settings and Help links, care circle refresh.
3. **Tasks** (`/tasks`): today's shared care task list, check off tasks, add task form (title, time, owner).
4. **Notes** (`/notes`): care notes log with author and time, add note form.
5. **Family** (`/family`): demo family members with roles, invite note labelled demo.
6. **Summary** (`/summary`): button generates a calm plain language daily summary from today's tasks and notes via POST /api/summary, labelled LIVE AI or DEMO; disclaimer shown.
7. **Settings** (`/settings`): profile editor for signed in users (resized base64 picture on users/{uid}, display name, email + sign in method, password reset, sign out) or an account card for guests; clear demo data; History list + clear history; Help and about with version from app config; disclaimer.
8. **Help** (`/help`): Q&A including the not medical advice disclaimer, DEMO meaning, privacy.

## Transition and animation plan

- Stack screens slide from the right.
- Every tappable element: Reanimated spring scale to about 0.95 on press in, spring settle on release; primary actions fire a light haptic on mobile.
- Chips pop (scale bounce) when selected. Hub tiles spring-press.
- Card stack: top card shows the next task; checking a task confirms in place.
- Care circle refresh: ring arc closes while refreshing, content settles back.
- Buttons never freeze: the summary generator shows BouncingDots while it works.

## Responsive plan

Breakpoints from useWindowDimensions in lib/theme.ts: under 600dp single column (hub grid stays 2 columns of tiles); 600 to 840dp content capped at 640; 840 to 1280dp content caps at 1024, two-pane flag on; 1280dp and up centred 1120 shell. Tap targets at least 44px, no horizontal scrolling, no truncated text. Widths 360, 390, 430, 600, 840, 1024 and 1440 CSS px are the check set (structure verified via responsive tokens; live width check belongs to the publish step).

## Per-screen quality + distinctness scores (self-check)

| Screen | Quality | Distinctness | Notes |
| --- | --- | --- | --- |
| Welcome | 9 | 9 | Lavender ground, Montserrat headline, care circle mark |
| Hub home | 9 | 10 | Hub grid + card stack; no tab bar, no listing board |
| Tasks | 9 | 9 | Plum check circles, today list, add form in place |
| Notes | 8 | 9 | Quiet log cards with author chips |
| Family | 8 | 9 | Member tiles with role pills |
| Summary | 9 | 9 | Calm summary card, DEMO/LIVE badge, disclaimer |
| Settings | 8 | 8 | Standard account pattern, CareBridge tokens |
| Help | 8 | 8 | Plain Q&A cards; disclaimer up front |

No screen could be mistaken for RescuePlate. Gate passed.
