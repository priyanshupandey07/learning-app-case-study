import { Lesson } from '../types/models';

/**
 * Raw course records. `lessonCount` is intentionally NOT stored here —
 * the mock API derives it from LESSONS so the two can never disagree.
 */
export const RAW_COURSES = [
  {
    id: 'c1',
    title: 'React Native Fundamentals',
    description:
      'Build your first mobile app. Components, styling, lists and the core APIs every React Native developer uses daily.',
  },
  {
    id: 'c2',
    title: 'TypeScript Essentials',
    description:
      'Add static types to JavaScript. Interfaces, generics and how types catch bugs before your code even runs.',
  },
  {
    id: 'c3',
    title: 'JavaScript Deep Dive',
    description:
      'Closures, the event loop, promises and async/await — the mechanics behind the language you use every day.',
  },
  {
    id: 'c4',
    title: 'Mobile UI Design Basics',
    description:
      'Spacing, typography and colour for developers. Make screens feel polished without being a designer.',
  },
  {
    id: 'c5',
    title: 'Git & GitHub Workflow',
    description:
      'Branches, pull requests and clean commit history. Collaborate on code without fear of losing work.',
  },
  {
    id: 'c6',
    title: 'AI-Assisted Development',
    description:
      'Use tools like Copilot and Claude effectively: prompting, reviewing generated code and validating correctness.',
  },
  {
    id: 'c7',
    title: 'Advanced Animations',
    description:
      'Gesture-driven, physics-based animation in React Native. New lessons are being written for this course.',
  },
];

export const LESSONS: Lesson[] = [
  // React Native Fundamentals
  {
    id: 'c1-l1',
    courseId: 'c1',
    title: 'What is React Native?',
    shortDescription: 'How one JavaScript codebase renders real native UI.',
    content:
      'React Native lets you build mobile apps using JavaScript and React. Unlike a web view wrapper, your components render to real native UI elements — a <Text> becomes a UITextView on iOS and a TextView on Android.\n\nThe key mental model: you write declarative components describing what the UI should look like for a given state, and React Native keeps the native screen in sync as that state changes.\n\nIn this course we use Expo, a toolchain that removes native build configuration so you can focus on writing the app itself.',
  },
  {
    id: 'c1-l2',
    courseId: 'c1',
    title: 'Core Components and Styling',
    shortDescription: 'View, Text, Image and the StyleSheet API.',
    content:
      'React Native ships a small set of core building blocks. View is your div, Text renders text (all text MUST live inside a Text component), and Image displays images.\n\nStyling uses JavaScript objects via StyleSheet.create. The properties look like CSS in camelCase, but there is no cascade — styles apply only to the component you give them to.\n\nLayout is done almost entirely with flexbox. The main difference from the web: flexDirection defaults to "column", because phone screens are vertical.',
  },
  {
    id: 'c1-l3',
    courseId: 'c1',
    title: 'Rendering Lists with FlatList',
    shortDescription: 'Efficiently display scrolling lists of data.',
    content:
      'Mobile apps are full of lists — feeds, catalogues, inboxes. Rendering hundreds of items at once would be slow, so React Native provides FlatList, which only renders the rows currently visible on screen.\n\nYou give FlatList three things: the data array, a renderItem function that maps an item to a component, and a keyExtractor so React can track rows across re-renders.\n\nFlatList also gives you niceties for free: pull-to-refresh via refreshControl, an ListEmptyComponent for empty states, and onEndReached for infinite scroll.',
  },
  {
    id: 'c1-l4',
    courseId: 'c1',
    title: 'Handling User Input',
    shortDescription: 'TextInput, Pressable and keeping state in sync.',
    content:
      'TextInput is the standard way to collect text. Make it a controlled component: store the value in state and update it in onChangeText. This keeps your UI and data in sync and makes features like live search trivial.\n\nFor taps, prefer Pressable over the older Touchable components — it gives you pressed-state styling and better accessibility.\n\nA practical tip: give touch targets at least 44x44 points. Small tap areas are the most common mobile usability mistake.',
  },
  // TypeScript Essentials
  {
    id: 'c2-l1',
    courseId: 'c2',
    title: 'Why Types Matter',
    shortDescription: 'Catching bugs at compile time instead of runtime.',
    content:
      'TypeScript adds a type system on top of JavaScript. The compiler checks your code before it runs, catching a whole class of bugs — typos in property names, wrong argument types, missing null checks — at build time.\n\nTypes are also documentation that cannot go stale. A function signature like getCourse(id: string): Promise<Course> tells you exactly what goes in and what comes out.\n\nEverything compiles down to plain JavaScript, so there is zero runtime cost.',
  },
  {
    id: 'c2-l2',
    courseId: 'c2',
    title: 'Interfaces and Type Aliases',
    shortDescription: 'Modelling the shape of your data.',
    content:
      'An interface describes the shape of an object: which properties exist and what type each one has. In this app, Course and Lesson are interfaces — every screen and component agrees on exactly what those objects look like.\n\nType aliases do something similar and additionally handle unions: type Status = "loading" | "success" | "error" restricts a value to exactly those three strings.\n\nUnion types like Status are one of TypeScript’s best features for UI work: they turn "did I handle every state?" into a compiler question instead of a testing question.',
  },
  {
    id: 'c2-l3',
    courseId: 'c2',
    title: 'Generics in Practice',
    shortDescription: 'Writing reusable, type-safe utilities.',
    content:
      'Generics let a function or type work with many types while staying type-safe. Array<T> is the classic example: the same array machinery works for numbers, strings or Course objects.\n\nIn this app, the useFetch<T> hook is generic: it can fetch a Course[] on one screen and a Lesson[] on another, and TypeScript knows the exact data type each time — no casting, no any.\n\nStart simple: write the concrete version first, then extract the generic when a second use case appears.',
  },
  // JavaScript Deep Dive
  {
    id: 'c3-l1',
    courseId: 'c3',
    title: 'Closures Explained',
    shortDescription: 'Functions that remember where they were created.',
    content:
      'A closure is a function bundled together with the variables from the scope where it was defined. When you write an event handler inside a React component, it "closes over" the props and state that existed on that render.\n\nThis is the source of the classic stale-closure bug: an old callback firing with old state. React’s dependency arrays in useEffect and useCallback exist precisely to manage this.\n\nUnderstand closures and half of React’s "rules of hooks" suddenly make sense.',
  },
  {
    id: 'c3-l2',
    courseId: 'c3',
    title: 'The Event Loop',
    shortDescription: 'Why JavaScript can be single-threaded and still fast.',
    content:
      'JavaScript runs one statement at a time on a single thread. Slow work (network requests, timers) is handed off to the host environment, and callbacks are queued to run when the thread is free.\n\nThe event loop is the mechanism that pulls the next queued task onto the thread. Promises use a special high-priority queue (microtasks), which is why a resolved promise callback runs before a setTimeout of 0.\n\nFor app developers the takeaway is simple: never block the thread with heavy synchronous work, because nothing — not even touch handling — can happen until it finishes.',
  },
  {
    id: 'c3-l3',
    courseId: 'c3',
    title: 'Promises and async/await',
    shortDescription: 'Writing asynchronous code that reads like sync code.',
    content:
      'A Promise represents a value that will exist later: it is pending, then either fulfilled with a value or rejected with an error.\n\nasync/await is syntax sugar over promises. Inside an async function, await pauses that function (not the whole app!) until the promise settles, and try/catch handles rejections like ordinary errors.\n\nIn this app every mock API call returns a promise, and the data-fetching hook awaits it, mapping the three promise states onto the loading, success and error UI states you see on screen.',
  },
  // Mobile UI Design Basics
  {
    id: 'c4-l1',
    courseId: 'c4',
    title: 'Spacing Systems',
    shortDescription: 'Why 4, 8, 16, 24 beats random padding values.',
    content:
      'Consistent spacing is the fastest way to make an interface look professional. Instead of choosing arbitrary numbers, define a scale — 4, 8, 12, 16, 24, 32 — and only use values from it.\n\nThis app keeps its scale in a theme file, so every margin and padding across every screen is drawn from the same small set of values. The result is visual rhythm: elements feel aligned even when they are in different components.\n\nWhen something looks "off", check spacing before touching colours or fonts. It is almost always spacing.',
  },
  {
    id: 'c4-l2',
    courseId: 'c4',
    title: 'Typography Hierarchy',
    shortDescription: 'Guiding the eye with size and weight.',
    content:
      'Users scan screens; they do not read them. A clear hierarchy — one title, clear section headings, quieter body text — tells the eye where to go first.\n\nYou rarely need more than three or four text sizes. Vary weight (regular vs semibold) and colour (full contrast vs muted grey) before adding more sizes.\n\nKeep line length comfortable: body text wider than ~35 characters per line on a phone gets tiring to read.',
  },
  // Git & GitHub Workflow
  {
    id: 'c5-l1',
    courseId: 'c5',
    title: 'Commits That Tell a Story',
    shortDescription: 'Small, focused commits with meaningful messages.',
    content:
      'A commit should represent one logical change: "add search to course list", not "stuff". Reviewers and future-you read commit history to understand why the code became what it is.\n\nWrite messages in the imperative mood ("add", "fix", "refactor") and keep the subject line under ~70 characters. If you need to explain why, add a body paragraph.\n\nSmall commits are also your safety net: they make bugs bisectable and changes easy to revert.',
  },
  {
    id: 'c5-l2',
    courseId: 'c5',
    title: 'Branches and Pull Requests',
    shortDescription: 'Working in parallel without treading on each other.',
    content:
      'A branch is a movable pointer to a commit — cheap to create, cheap to throw away. Do feature work on a branch and keep main always releasable.\n\nA pull request packages a branch for review: the diff, the discussion, and the CI checks in one place. Even solo developers benefit — a PR is a checkpoint where you re-read your own changes.\n\nRebase or merge is a team convention; what matters is that main stays clean and every change was reviewed by at least one pair of eyes.',
  },
  // AI-Assisted Development
  {
    id: 'c6-l1',
    courseId: 'c6',
    title: 'Prompting for Code',
    shortDescription: 'Context in, quality out.',
    content:
      'AI coding tools are only as good as the context you give them. "Write a search function" produces something generic; "write a pure TypeScript function that filters Course objects by a case-insensitive keyword match on title or description" produces exactly what your app needs.\n\nState your constraints explicitly: the framework, the types involved, edge cases you care about, and what the code must NOT do.\n\nTreat the first response as a draft. The loop is prompt, review, refine — not prompt, paste, pray.',
  },
  {
    id: 'c6-l2',
    courseId: 'c6',
    title: 'Reviewing Generated Code',
    shortDescription: 'You own every line, no matter who wrote it.',
    content:
      'When AI writes code, you are the reviewer of record. Read every line and ask: do I understand what this does? Would I be comfortable debugging it at 2am?\n\nCommon things to catch: hallucinated APIs that do not exist, missing edge cases (empty arrays, null values), stale patterns from older library versions, and silent swallowing of errors.\n\nValidation is non-negotiable: run the type checker, exercise every state the code can produce, and test the unhappy paths — especially the ones the AI did not mention.',
  },
];
