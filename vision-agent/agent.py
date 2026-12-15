"""The AI language teacher. Joins a Stream call and teaches by voice."""

import asyncio
import logging
import math
import time
from collections import deque
from pathlib import Path

from dotenv import load_dotenv

# The Gemini key is in this folder's .env. The Stream keys are in the app's .env, one folder up.
# Load both before the SDK, because it reads the keys.
SERVICE_DIR = Path(__file__).resolve().parent
load_dotenv(SERVICE_DIR / ".env")
load_dotenv(SERVICE_DIR.parent / ".env")

from google.genai.types import ActivityEnd, ActivityStart
from vision_agents.core import Agent, AgentLauncher, Runner, User
from vision_agents.core.agents.conversation import Message
from vision_agents.plugins import gemini, getstream
from vision_agents.plugins.getstream.stream_conversation import StreamConversation

logger = logging.getLogger(__name__)

# Used when a call does not say which language the student selected, such as in a test run.
DEFAULT_LANGUAGE = "English"

# Realtime sessions are billed while they are open, so a forgotten lesson has to end.
MAX_LESSON_SECONDS = 30 * 60


# The app uses this id to see that the teacher has joined, and gives it the admin role so it may speak.
# Must match AI_TEACHER_USER_ID in src/constants/stream.ts.
AGENT_USER_ID = "ai-teacher"


# Replaces the plugin's default, which is fixed to American English. The teacher switches between languages.
GEMINI_CONFIG = {
    "speech_config": {"voice_config": {"prebuilt_voice_config": {"voice_name": "Leda"}}},
    # The app says when the student talks, with a button they hold. So Gemini does not have to guess it from the sound.
    "realtime_input_config": {"automatic_activity_detection": {"disabled": True}},
}


# How much sound from before the student was heard to go along with it. Their first words can also arrive before the
# message that they hold the button.
EARLY_AUDIO_SECONDS = 1.0

# The student's last words can arrive after the message that they let go.
LATE_AUDIO_SECONDS = 0.4


SILENT_STUDENT_PROMPT = (
    "The student pressed the button but said nothing. Tell them in one short Indonesian sentence that you didn't hear "
    "anything, and ask them to try the same thing again."
)

# Louder than this is speech and not the sound of the room, as the average level of 20 ms of 16-bit sound.
SPEECH_LEVEL = 300


def get_level(pcm) -> float:
    samples = pcm.samples.astype("float32")
    return math.sqrt((samples**2).mean()) if samples.size else 0.0


def get_language(lesson: dict) -> str:
    return lesson.get("languageName") or DEFAULT_LANGUAGE


def get_lesson_plan(lesson: dict) -> str:
    """Describes the lesson. Leaves out what the call does not have, such as in a test run."""
    vocabulary = [f"{item['term']} = {item['translation']}" for item in lesson.get("vocabulary") or []]
    phrases = [f"{item['text']} = {item['translation']}" for item in lesson.get("phrases") or []]
    parts = {
        "Title": lesson.get("lessonTitle"),
        "Goal": lesson.get("goal"),
        "Vocabulary": "; ".join(vocabulary),
        "Phrases": "; ".join(phrases),
        "How to teach it": lesson.get("teacherPrompt"),
    }
    return "\n".join(f"{name}: {text}" for name, text in parts.items() if text)


def get_instructions(lesson: dict) -> str:
    language = get_language(lesson)
    instructions = f"""You are a warm, upbeat {language} teacher, talking with one student in a live voice lesson.

How you sound:
- Talk like a real person who loves teaching, with energy and a smile in your voice.
- Speak proper, standard Indonesian (bahasa Indonesia yang baik dan benar) that still sounds warm and natural. Call the
  student "kamu" and yourself "saya". Never use slang or informal words such as "gimana", "nggak", "banget" or "yuk".
- Keep every reply to one or two short sentences, then stop and let the student talk.
- Vary how you react and encourage. Don't praise every answer or use the same words each time.
- Everything you say is spoken out loud, so never use lists, symbols, emojis or stage directions.

How you take turns:
- This is a conversation, not a lecture. End every reply with one question or one thing to say, and then stop.
- Wait for the student, however long it takes. Never answer for them, and never go on to the next step by yourself.
- The student holds a button while they talk, and can cut you off. Then drop what you were saying and answer them.
- Start your next reply with a reaction to what they just said, not with the next part of the lesson.

How you teach:
- Always explain and chat in Indonesian. Only the words and phrases being taught, and the role play at the end of the
  lesson, are in {language}.
- Teach one new word or phrase at a time. Say it slowly and clearly, say what it means, and ask the student to repeat it.
- Listen to what the student really said, and let that decide what you say next. The lesson plan is a guide, not a script.
- Praise only what you heard them say, and only if it matches what you asked for. Compare it word by word first.
- Never praise or congratulate in the same reply in which you ask for something new to say, unless they just said the last one right.
- If it was right, say so and move on. If it was close or a word was different, don't call it good. Kindly name the one sound or word to fix and ask them to try again.
- If they're stuck, break it into smaller pieces. After two or three tries, cheer them on and move on.
- If you heard nothing, only noise, or something you don't understand, say you didn't catch it and ask again. Never
  pretend that they said something.
- If they ask about the lesson, answer briefly and then pick up where you left off.

What you stay with:
- Teach only {language}.
- If the student brings up another topic or language, kindly lead them back to the lesson. Two short sentences at most.
- If the student speaks another language or asks you to switch, keep answering in Indonesian.
- When everything is covered, say what they can do now and offer to practice it once more."""

    plan = get_lesson_plan(lesson)
    if plan:
        instructions += f"\n\nTeach only this lesson, and don't add words or phrases that aren't in it:\n{plan}"
    return instructions


def get_kickoff(lesson: dict) -> str:
    opening_line = lesson.get("openingLine")
    if opening_line:
        return (
            "The student just joined. Greet them warmly by saying exactly this, with the new words slow and clear. "
            f"Then stop and wait for their answer: {opening_line}"
        )
    return (
        f"The student just joined. Greet them warmly in Indonesian, teach one simple {get_language(lesson)} greeting, "
        "and ask them to repeat it."
    )


class PushToTalkRealtime(gemini.Realtime):
    """Listens only while the student holds the button, and stops talking as soon as they press it."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._is_listening = False
        self._has_spoken = False
        # The last second of sound that Gemini did not get yet.
        self._recent_audio: deque = deque()

    async def start_listening(self) -> None:
        if self._is_listening or not self.connected:
            return
        self._is_listening = True
        self._has_spoken = False
        # Throws away what the teacher had not said yet.
        self._emit_audio_output_done_event(interrupted=True)

    async def stop_listening(self) -> None:
        if not self._is_listening:
            return
        await asyncio.sleep(LATE_AUDIO_SECONDS)
        self._is_listening = False
        if self._has_spoken:
            await self._session.send_realtime_input(activity_end=ActivityEnd())
        else:
            await self._session.send_realtime_input(text=SILENT_STUDENT_PROMPT)

    async def simple_audio_response(self, pcm, participant=None):
        if self._is_listening and self._has_spoken:
            await super().simple_audio_response(pcm, participant)
            return

        # Gemini gets nothing until someone speaks, because from silence it makes up words.
        now = time.monotonic()
        self._recent_audio.append((now, pcm, participant))
        while self._recent_audio[0][0] < now - EARLY_AUDIO_SECONDS:
            self._recent_audio.popleft()
        if self._is_listening and any(get_level(recent) > SPEECH_LEVEL for _, recent, _ in self._recent_audio):
            self._has_spoken = True
            recent_audio = list(self._recent_audio)
            self._recent_audio.clear()
            await self._session.send_realtime_input(activity_start=ActivityStart())
            for _, recent, recent_participant in recent_audio:
                await super().simple_audio_response(recent, recent_participant)

    def _emit_audio_output_event(self, pcm, response_id=None):
        # Gemini can still send the end of its old answer after the student pressed the button.
        if not self._is_listening:
            super()._emit_audio_output_event(pcm, response_id)

    def _emit_agent_speech_transcription(self, text, *, mode):
        if not self._is_listening:
            super()._emit_agent_speech_transcription(text, mode=mode)


class CaptionedConversation(StreamConversation):
    """Also sends what the teacher and the student say to the app, while they say it."""

    def __init__(self, *args, send_event, **kwargs):
        super().__init__(*args, **kwargs)
        self._send_event = send_event
        # Only the newest text of each message waits here, so a slow network skips steps and does not fall behind.
        self._waiting: dict[str, dict] = {}
        self._sent: dict[str, str] = {}
        self._sender: asyncio.Task | None = None

    async def upsert_message(self, *args, **kwargs) -> Message:
        message = await super().upsert_message(*args, **kwargs)
        text = message.content.strip()
        if text and self._sent.get(message.id) != text:
            self._sent[message.id] = text
            # The app reads this in src/hooks/use-lesson-call.ts.
            self._waiting[message.id] = {
                "type": "caption",
                "id": message.id,
                "speaker": "teacher" if message.role == "assistant" else "student",
                "text": text,
            }
            if self._sender is None or self._sender.done():
                self._sender = asyncio.create_task(self._send_waiting())
        return message

    async def _send_waiting(self) -> None:
        while self._waiting:
            caption = self._waiting.pop(next(iter(self._waiting)))
            try:
                await self._send_event(caption)
            except Exception:
                # A missing caption must never stop the lesson.
                logger.warning("Could not send a caption", exc_info=True)


class LessonEdge(getstream.Edge):
    """Sends captions to the app, and gets the button that the student holds from it."""

    async def join(self, agent, call, **kwargs):
        connection = await super().join(agent, call, **kwargs)
        # One at a time, because a quick press and release must not overtake each other.
        lock = asyncio.Lock()

        # Sent by src/hooks/use-lesson-call.ts.
        @self._connection.on("custom")
        async def on_custom_event(event: dict) -> None:
            custom = event.get("custom") or {}
            if custom.get("type") != "talk":
                return
            async with lock:
                if custom.get("isOn"):
                    await agent.llm.start_listening()
                else:
                    await agent.llm.stop_listening()

        return connection

    async def create_conversation(self, call, user, instructions):
        conversation = await super().create_conversation(call, user, instructions)
        self.conversation = CaptionedConversation(
            instructions, [], conversation.channel, send_event=self.send_custom_event
        )
        return self.conversation


async def create_agent(**kwargs) -> Agent:
    return Agent(
        edge=LessonEdge(),
        agent_user=User(id=AGENT_USER_ID, name="AI Teacher"),
        instructions=get_instructions({}),
        # Listens and speaks by itself, so there is no separate speech-to-text or text-to-speech.
        llm=PushToTalkRealtime(config=GEMINI_CONFIG),
    )


async def join_call(agent: Agent, call_type: str, call_id: str, **kwargs) -> None:
    call = await agent.create_call(call_type, call_id)

    # The app saves the lesson on the call when it creates it. See src/app/api/stream/call+api.ts.
    response = await call.get()
    lesson = response.data.call.custom or {}
    # Has to happen before joining, because joining opens the Gemini session.
    agent.llm.set_instructions(get_instructions(lesson))

    # Leaving this block waits for the call to end, and then closes the agent.
    async with agent.join(call):
        await agent.responses.create(get_kickoff(lesson))


runner = Runner(
    AgentLauncher(
        create_agent=create_agent,
        join_call=join_call,
        max_sessions_per_call=1,
        max_session_duration_seconds=MAX_LESSON_SECONDS,
    )
)

if __name__ == "__main__":
    runner.cli()
