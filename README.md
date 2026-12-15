# Speaky

A mobile app for learning languages by talking with an AI teacher, built with [Expo](https://expo.dev). The teacher joins a live audio call, explains in Indonesian, and shows what it says as live captions.

It teaches English, Arabic, Japanese and Korean. The interface is in Indonesian.

## Screenshots

Taken on an iPhone 18 Pro simulator.

| Onboarding | Sign in | Choose a language | Home |
| --- | --- | --- | --- |
| <img src="docs/screenshots/onboarding.png" alt="Onboarding with the cat mascot and greetings in three languages" width="200"> | <img src="docs/screenshots/sign-in.png" alt="Sign in with email, Google, Facebook or Apple" width="200"> | <img src="docs/screenshots/language-selection.png" alt="Language selection with English, Arabic, Japanese and Korean" width="200"> | <img src="docs/screenshots/home.png" alt="Home with the daily goal, current unit and plan for today" width="200"> |
| **Lessons** | **Audio lesson** | **Audio lesson in Arabic** | **Lesson details** |
| <img src="docs/screenshots/lessons.png" alt="Japanese lessons with one completed and one in progress" width="200"> | <img src="docs/screenshots/audio-lesson.png" alt="English audio lesson with live captions of the AI teacher" width="200"> | <img src="docs/screenshots/audio-lesson-arabic.png" alt="Arabic audio lesson with live captions of the AI teacher" width="200"> | <img src="docs/screenshots/lesson-detail.png" alt="Korean lesson with its goal, scenario and phrases" width="200"> |

## Features

| Area | What you can do |
| --- | --- |
| **Account** | Sign up with email and password, sign in with a code sent by email, or continue with Google, Facebook or Apple. |
| **Languages** | Search and pick one of four languages. The choice is saved on the device. |
| **Home** | See the daily goal, streak, current unit and the plan for today. |
| **Lessons** | Browse 15 beginner (A1) lessons, each with vocabulary, phrases and a goal. |
| **Audio lesson** | Talk with the AI teacher: hold the button to speak, let go to get an answer. Pressing it also interrupts the teacher. |
| **Live captions** | Read what you and the teacher say, while it is being said. |

## Tech stack

| Tool | Version |
| --- | --- |
| Expo (Expo Router, API routes) | 58 |
| React Native | 0.88 |
| React | 19.3 |
| TypeScript | 6 |
| NativeWind / Tailwind CSS | 5 (RC) / 4 |
| Zustand + AsyncStorage | 5 / 2 |
| Clerk (authentication) | 4 |
| Stream Video (audio calls) | 1.49 |
| Vision Agents + Gemini Live (AI teacher, Python) | 0.9 |
| PostHog (analytics) | 5 |

## Getting started

**Prerequisites:** Node.js 22.13+, 24.3+ or 26+, [uv](https://docs.astral.sh/uv/getting-started/installation/) for the Python service, and Xcode or Android Studio. You also need keys from [Clerk](https://clerk.com), [Stream](https://getstream.io) and [Google AI Studio](https://aistudio.google.com/apikey).

```bash
npm install

# one env file for the app, one for the AI teacher
cp .env.example .env
cp vision-agent/.env.example vision-agent/.env
```

Fill in the keys, then run the app and the teacher in two terminals:

```bash
# terminal 1: builds the app, and starts Metro with the API routes
npm run ios        # or: npm run android

# terminal 2: the AI teacher
cd vision-agent
uv sync
uv run agent.py serve
```

The app uses native modules for audio calls, so it needs this development build and does not run in Expo Go.

| Service | Port | Started by |
| --- | --- | --- |
| Metro and the API routes | 8081 | `npm run ios` / `npm run android` / `npm start` |
| AI teacher | 8000 | `uv run agent.py serve` |

### Environment variables

| Variable | File | Used for |
| --- | --- | --- |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | `.env` | Signing in. The app does not start without it. |
| `CLERK_JWT_KEY` | `.env` | Checking in the API routes who is signed in. |
| `STREAM_API_KEY` / `STREAM_API_SECRET` | `.env` | Creating calls and tokens. Also read by the AI teacher. |
| `VISION_AGENT_URL` | `.env` | Where the AI teacher runs. Defaults to `http://127.0.0.1:8000`. |
| `POSTHOG_PROJECT_TOKEN` / `POSTHOG_HOST` | `.env` | Analytics (optional). |
| `GOOGLE_API_KEY` | `vision-agent/.env` | Gemini Live, the voice of the teacher. |

Only variables that start with `EXPO_PUBLIC_` and the PostHog project token end up in the app. The other keys stay on the server.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Starts Metro for a development build that is already installed. |
| `npm run ios` | Builds and opens the app on an iOS simulator. |
| `npm run android` | Builds and opens the app on an Android emulator. |
| `npm run web` | Opens the app in the browser. Audio lessons do not work there. |
| `npm run lint` | Runs ESLint. |
| `npx tsc --noEmit` | Type-checks the app. |

## Architecture

```mermaid
flowchart LR
  App["Expo app"] -- "session token" --> API["API routes<br/>src/app/api"]
  API -- "create call, tokens" --> Stream[("Stream")]
  API -- "start / stop" --> Agent["AI teacher<br/>vision-agent :8000"]
  App <-- "audio, captions" --> Stream
  Agent <-- "audio, captions" --> Stream
  Agent <-- "voice" --> Gemini["Gemini Live"]
  App --> Clerk[("Clerk")]
```

```
src/
  app/          screens, navigators and API routes (Expo Router)
    (auth)/     sign in, sign up, email code
    (tabs)/     home, lessons, AI teacher, chat, profile
    api/        server code: Stream calls and tokens, start and stop the teacher
  components/   shared UI
  data/         languages, units and lessons
  hooks/        useLessonCall: the whole audio lesson
  lib/          Clerk, Stream and PostHog helpers
  store/        the selected language
  theme/        colors, fonts and type styles
vision-agent/   the AI teacher, a Python service
```

### How an audio lesson works

1. Opening a lesson calls `/api/stream/call`. It creates a Stream call and stores the lesson in it.
2. The app joins the call and asks for the microphone.
3. `/api/agent/start` checks that the call belongs to the user and sends the teacher to it.
4. The teacher reads the lesson from the call and says the opening line.
5. Holding the button sends a `talk` event. The teacher goes quiet, listens, and answers after the button is released.
6. The teacher sends captions for both speakers as custom call events, with everything said so far in that turn.
7. Leaving the screen ends the call for everyone.

More about the Python service is in [vision-agent/README.md](vision-agent/README.md).

## Key decisions

- **Hold to talk instead of automatic turn detection.** Learners pause to think, and a teacher that guesses when they are done would cut them off.
- **Silence never reaches Gemini.** The service sends audio only after it hears speech, because the model makes up words from silence.
- **Captions skip steps on a slow network.** Only the newest text of each message waits to be sent, so captions do not fall behind the voice.
- **Secrets stay in the API routes.** The app only gets short-lived Stream tokens, after the server has checked the Clerk session.
- **Lessons are typed files, not a database.** To add a language, add its code in `src/types/learning.ts`, then its details, units and lessons in `src/data/`.

## Known limitations

- Progress, streak and the ratings in a lesson are sample data. Finishing a lesson does not save anything yet.
- The AI Teacher, Chat and Profile tabs are placeholders. Profile only has a sign out button.
- Audio lessons do not work on web.
- The AI teacher's server has no authentication, so keep it on localhost.
- A lesson ends after 30 minutes, because the voice session is billed while it is open.
- There are no automated tests yet.

## Credits

- Flags: [flagcdn.com](https://flagcdn.com).
- Placeholder lesson photos: [Unsplash](https://unsplash.com).
- Font: [Poppins](https://fonts.google.com/specimen/Poppins).
