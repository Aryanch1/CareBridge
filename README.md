# CareBridge

Caring for Mom, together. CareBridge, by Aryanmouli Cherupalli, helps families caring for an ageing parent or a loved one coordinate care in one calm place: a shared care task list for today, a care notes log, family members with roles, and an AI daily summary that turns today's tasks and notes into plain language the whole family can read.

## Who it helps

- **Families caring for a parent** who split medicines, meals, visits and appointments between siblings and relatives, and need one shared view of today.
- **The person being cared for**, whose care is steadier when nothing depends on one person's memory.
- **Family members far away**, who can read the daily summary and feel in the loop.

## Features

- Hub home: greeting, a card-stack hero showing today's next task, a big today progress number, and a 2-column hub grid to Tasks, Notes, Family and Summary. No bottom tab bar; inner screens use a top header with a hub chip row.
- Today's tasks: a shared care list (medicines given, meals, visits, appointments) with check-off circles, times and owners, plus an add task form.
- Care notes log: short notes with author and time, plus an add note form.
- Family: demo members of The Sharma Family caring for Meera (Mom), with roles (Coordinator, Medicine helper, Visitor, Doctor contact) and a demo invite note.
- AI daily summary: one button turns today's tasks and notes into a calm plain language summary via the Python serverless endpoint, labelled LIVE AI, or DEMO when it comes from the on-device demo engine.
- Demo data: 5 tasks, 3 notes and 4 family members, clearly labelled DEMO and clearable in Settings.
- Full accounts system: Welcome gate with Continue with Google, Create account, Log in with Forgot password, and Continue without an account (guest, per visit only). Signed in users stay signed in, and Settings has a profile editor with a resized picture, display name, password reset and sign out. Firebase is not wired yet (TODO-CAREBRIDGE placeholders), so the app runs in full local and guest mode until then.
- Selections and forms start fresh every visit; History is saved on device and can be cleared in Settings.
- Disclaimer: CareBridge is not medical advice. Confirm care decisions, medicines and doses with the person's doctor or pharmacist.

## Live web app

Live link added at publish. Run it locally with the commands below.

## Figma design

Figma link added at publish. The design system is documented in DESIGN.md.

## How to run

```sh
npm install
npx expo start          # then press a (Android), i (iOS) or w (web)
npx expo export --platform web   # production web build into dist/
```

Backend (Python, Vercel serverless):

```sh
# POST /api/summary in api/summary.py — deploy with the web app on Vercel
python3 -m py_compile api/summary.py
```

Set `GEMINI_API_KEY` in the server environment for live summaries; without it the endpoint answers 501 and the app uses its honest on-device demo engine and labels the result DEMO.

## Tech stack

React Native + Expo (SDK 58) + TypeScript, one codebase for Android, iOS and web; expo-router; Montserrat display font; react-native-reanimated spring press states; expo-haptics; expo-blur two-layer glass cards; Python serverless backend on Vercel; Google Gemini (gemini-3.5-flash-lite) server-side only; Firebase Auth and Firestore accounts pattern (not yet configured, TODO-CAREBRIDGE).

## License

MIT License. Copyright (c) 2026 Aryanmouli Cherupalli. See LICENSE.
