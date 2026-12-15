# Vision Agent

The AI language teacher. A Python service that joins a Stream call and teaches by voice, built with
[Vision Agents](https://visionagents.ai). Gemini Live listens and speaks, and Stream Edge carries the audio.

## Setup

1. Install [uv](https://docs.astral.sh/uv/getting-started/installation/). It also installs the right Python version.
2. Copy `.env.example` to `.env` in this folder and add your `GOOGLE_API_KEY`. The Stream keys come from the
   `.env` file in the root of the repo.
3. Run `uv sync` in this folder.

## Run

```bash
uv run agent.py run     # one test lesson, opens a call in the browser
uv run agent.py serve   # HTTP server on http://127.0.0.1:8000
```

With the server running:

| Request                                  | What it does                                                   |
| ---------------------------------------- | -------------------------------------------------------------- |
| `GET /ready`                             | Answers 200 when the service can start lessons                 |
| `POST /calls/{call_id}/sessions`         | Sends the teacher to a call. Body: `{"call_type": "audio_room"}` |
| `DELETE /calls/{call_id}/sessions/{id}`  | Takes the teacher out of the call                              |

The endpoints have no authentication, so keep the server on localhost and don't expose it to the internet.

The app never calls these endpoints itself. Its API routes `/api/agent/start` and `/api/agent/stop` check who is
signed in and forward the request to `VISION_AGENT_URL`, which is `http://127.0.0.1:8000` by default.

## The lesson

`/api/stream/call` saves the lesson in the call's custom data, and the teacher reads it before it joins:
`lessonTitle`, `languageName`, `goal`, `vocabulary`, `phrases`, `teacherPrompt` and `openingLine`. A call without
them, such as in a test run, gets a general English lesson.

The student holds a button to talk. The app sends `{"type": "talk", "isOn": true | false}` as a custom call event.
The teacher goes quiet on `true`, listens, and answers after `false`. The browser of a test run has no such button,
so there the teacher only says hello.

While they talk, the teacher sends live captions to the app as custom call events:
`{"type": "caption", "id", "speaker": "teacher" | "student", "text"}`. `text` is everything said so far in that turn.

The teacher always explains in standard Indonesian. Only the words being taught and the role play are in the language
of the lesson.
