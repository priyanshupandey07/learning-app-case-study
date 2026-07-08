# Learning App 📚

A small learning app built in React Native (Expo + TypeScript) for the Learning App case study.
Users browse a course catalogue, search it by keyword, open a course to see its lessons, mark
lessons as completed, and read full lesson content.

> **Demo:** screenshots below · [screen recording](#screenshots)

## Features

- **Welcome screen** — a lightweight landing page into the catalogue
- **Course list** fetched from a mock API — title, short description, lesson count
- **Keyword search** over title *and* description (case-insensitive, debounced 250 ms)
- **Lesson list** per course with tap-to-toggle completion (local state only, per the brief)
- **Lesson detail** screen with full text content and a completion button
- **All three data states handled explicitly:** skeleton loading placeholders, a friendly
  error screen with retry, and empty states (no search results / course with no lessons)
- **Course progress** — completed/total indicator and progress bar on each course card
- **Pull-to-refresh** on both lists
- Accessible touch targets (44 pt+), `accessibilityRole`/`accessibilityState` on interactive elements

## Setup

Prerequisites: Node 20+, npm, and either the **Expo Go** app on your phone or an emulator.

```bash
git clone <repo-url>
cd learning-app
npm install
npx expo start
```

Then scan the QR code with Expo Go (Android) / the Camera app (iOS), or press `a` / `i`
for an emulator. `react-native-web` is included, so pressing `w` runs it in the browser too.

**Demoing the error state:** set `SIMULATE_ERROR = true` in `src/api/config.ts` — every
request will fail so you can see the error screen and Retry flow. Simulated latency is
configurable in the same file.

## Project structure

```
src/
├── api/            # Mock API: data, latency/error simulation, fetch functions
├── components/     # Reusable UI: CourseCard, LessonRow, SearchBar, states, Skeleton…
├── context/        # ProgressContext — lesson completion (Context + useReducer)
├── hooks/          # useFetch, useCourses, useLessons, useDebouncedValue
├── navigation/     # Typed stack navigator + RootStackParamList
├── screens/        # CourseList, LessonList, LessonDetail
├── theme/          # Design tokens: colors, spacing, typography, radii
├── types/          # Domain models (Course, Lesson)
└── utils/          # Pure functions (searchCourses)
```

Organised by *role* (screens/components/hooks) rather than by feature — the right
granularity for a 3-screen app, with a clear migration path to feature folders as it
grows (see [Scaling](#scaling-to-50-screens)).

## Design decisions

**Mock API shaped like a real one.** `src/api/mockApi.ts` exposes `async` functions that
return promises after a simulated 700 ms delay and *throw* on failure — the same contract
as a real HTTP client. Swapping in a real backend touches only this file. Lesson counts
are derived from the lessons dataset at "request" time so the two can never disagree.

**A status state machine instead of boolean flags.** `useFetch<T>` returns
`status: 'loading' | 'success' | 'error'` rather than `isLoading`/`isError` booleans, so
impossible combinations (loading *and* error) can't be represented, and every screen
must handle every state. It also guards against stale responses and state updates after
unmount via a request-id counter, and distinguishes full reloads (Retry) from soft
refreshes (pull-to-refresh keeps data on screen).

**Context + useReducer for completion state.** The brief says completion is local state
only. React's built-ins are the right-sized tool; Redux or Zustand would add a dependency
without adding value at this scale. The state shape `{ [courseId]: { [lessonId]: true } }`
makes per-course progress an O(1) lookup for the course cards.

**Search as a pure function.** `searchCourses()` has no React or React Native imports —
trivially unit-testable and directly reusable on the web. The screen debounces input by
250 ms so filtering doesn't run on every keystroke.

**Typed navigation.** All routes and params live in one `RootStackParamList`. Navigating
with a wrong param name is a compile error, not a runtime crash.

**Design tokens.** Every colour, spacing and font size comes from `src/theme` — screens
contain no magic numbers, and a dark mode would mostly be a second token set.

## AI-assisted development

**Tools used:** Claude (Anthropic) as an agentic coding assistant — architecture
discussion, code generation, and automated verification.

**How I worked:** I treated the AI as a pair programmer with me as the reviewer of
record. The loop was: agree on the architecture first (no code), generate one layer at a
time (API → hooks → context → components → screens), then review and verify each piece
before moving on.

**Example prompts:**
- *"Design the architecture for a 3-screen Expo TypeScript learning app before writing any
  code: navigation, state management for local-only lesson completion, and a mock API
  whose loading/error states a reviewer can actually see. Compare options and justify."*
- *"Write a data-fetching hook that models loading/success/error as a union-typed state
  machine, ignores stale responses, and separates full reload from pull-to-refresh."*
- *"Review the screens for edge cases: empty search results vs a genuinely empty course
  list, a course with zero lessons, rapid navigation during fetch."*

**Where AI helped most:** scaffolding consistent, typed boilerplate (components, styles,
navigation typing) fast, and proposing edge cases I then verified.

**What I corrected/directed:** chose Context over a state library (AI-agnostic tools often
default to Redux); required the derived-lesson-count design after spotting the count could
drift from data; caught that the "no results" empty state wrongly assumed a search query
was present; added the Android `colors` prop to `RefreshControl` (`tintColor` is iOS-only).

**How I validated correctness:**
- `npx tsc --noEmit` clean under `strict: true`
- Runtime assertions on the pure logic (search: case-insensitivity, whitespace queries,
  description matches, no-match; API: latency, derived counts, per-course filtering)
- A full Metro bundle (`npx expo export`) to prove the app graph compiles
- A scripted DOM-level integration test: the real app rendered via react-native-web and
  driven programmatically (typing, clicks, navigation) — 26 assertions covering the
  loading skeleton, all search behaviours, both empty states, completion toggling from
  list and detail, cross-screen progress consistency, and the error + retry flow
- Manual testing of every state on device: loading, error + retry (via the
  `SIMULATE_ERROR` flag), empty search, empty course, completion toggling from both the
  lesson list and detail screens, pull-to-refresh

## Architecture thinking

### Reusing code with a React web app

The codebase is deliberately layered by *platform coupling*:

| Layer | Files | Web reuse |
|---|---|---|
| Domain types | `src/types` | As-is |
| API client | `src/api` | As-is (already promise-based) |
| Business logic | `src/utils`, `useFetch`, `useDebouncedValue`, `ProgressContext` | As-is — no RN imports |
| Design tokens | `src/theme` | As-is (map to CSS variables) |
| Screens/components | `src/screens`, `src/components` | Rewritten per platform |

In a monorepo, everything above the UI line moves to a shared `packages/core`; the native
and web apps each implement only their view layer. That boundary was a design constraint
from the start — e.g. keeping search a pure function instead of writing it inline in the
screen.

### Scaling to 50+ screens

- **Feature folders:** move from role-based to `src/features/<feature>/{screens,components,hooks}`,
  keeping shared primitives in `src/components/ui`. The current hooks/context/theme layers
  move unchanged.
- **Navigation:** split the single stack into per-feature navigators composed in a root
  tab/drawer navigator; `RootStackParamList` becomes a union of per-feature param lists.
- **Data:** replace `useFetch` call-sites with React Query (same `status` mental model, adds
  caching, deduplication and retries) behind the same hook names — screens wouldn't change.
- **State:** Context is fine for rarely-changing state; high-churn shared state would move
  to Zustand slices per feature to avoid re-render cascades.
- **Quality gates:** ESLint + Prettier in CI, unit tests for utils/hooks, and E2E smoke
  tests (Maestro) for the critical paths.

## Future improvements

Persist completion with AsyncStorage (left out to respect the "local state only" brief),
unit tests via jest-expo, dark mode from the existing token layer, and lesson-to-lesson
navigation from the detail screen.

## Screenshots

Captured on a physical Android device via Expo Go.

| Welcome | Courses | Search |
|---|---|---|
| <img src="screenshots/welcome.jpg" width="240"> | <img src="screenshots/courses.jpg" width="240"> | <img src="screenshots/search.jpg" width="240"> |

| No results | Lessons | Completed |
|---|---|---|
| <img src="screenshots/search-empty.jpg" width="240"> | <img src="screenshots/lessons.jpg" width="240"> | <img src="screenshots/lessons-completed.jpg" width="240"> |

| Course progress | Empty course | Lesson detail | Error state |
|---|---|---|---|
| <img src="screenshots/courses-progress.jpg" width="180"> | <img src="screenshots/empty-course.jpg" width="180"> | <img src="screenshots/lesson-detail.jpg" width="180"> | <img src="screenshots/error.png" width="180"> |
