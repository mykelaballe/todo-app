# Todo App (React Native / Expo)

A small, working todo list app — built as demo context for the
[grill-with-docs](https://www.aihero.dev/grill-with-docs) skill.

## What's here

- Add a task, mark it complete, delete it
- Tasks persist locally via `AsyncStorage`
- No backend, no auth, no notifications — deliberately minimal

```
src/
  components/
    TaskInput.tsx     — text input + add button
    TaskItem.tsx       — single task row with checkbox + delete
  screens/
    TodoListScreen.tsx — main screen, wires state + storage together
  storage/
    taskStorage.ts     — AsyncStorage load/save helpers
  types/
    index.ts           — Task type
App.tsx                — entry point
```

## Setup

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` for web, `i` for iOS simulator,
`a` for Android emulator.

## Why this app is a good grill-with-docs demo

It's deliberately unfinished in one direction: **there are no notifications.**
That's the fuzzy feature you introduce live, on camera, for the grill to dig
into.

### Suggested fuzzy prompt to kick off the grill

> "We want to add notifications to this app so users get reminded about their
> tasks."

That single sentence leaves real ambiguity for the grill to resolve:

- What actually triggers a notification? (a due date? manual reminder? task
  left incomplete after N days?)
- The `Task` type has an optional `dueDate`, shown on the task row — but
  nothing reads it to trigger a reminder yet
- Where does a reminder live — is it part of the `Task` model, or a separate
  concept entirely?
- Local device notifications only, or does this imply a backend later?

That last point — local-only vs. something that implies a backend — is a good
candidate for the grill to flag as an actual ADR, since walking it back later
means rearchitecting storage, not just renaming a field.

## Resetting between takes

Tasks are stored on-device via AsyncStorage, not in this repo, so the code
itself stays clean between recordings. If you want a fully fresh app state,
clear the app's storage from Expo Go or reinstall it in the simulator.
