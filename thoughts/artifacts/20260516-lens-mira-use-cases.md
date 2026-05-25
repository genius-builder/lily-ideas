# Lens: Mira Murati - Use Case Collection
**Participants:** Lily + Mira Murati
**Persona source:** People/20260515_tml_mira_murati.md
**Topic:** Testing 6 TML demo capabilities against GPT Realtime
**Started:** 2026-05-16 23:28 Saturday

---

# Demo
## 1. Dialog Management ✓
**User:** I'm going to tell you a story and whenever you hear an animal word, please count the number immediately.

**Model:** Gotcha. I'll count them out as you go. Let's hear it.

**User:** Okay. Last weekend I drove down to South Bay to visit a farm. On the way there I saw a deer and when we got to the farm we watched a demonstration of sheep shearing.

**Model:** Two.

**User:** Then on the way back we saw a coyote. And I really wish I saw a capybara instead.

**Model:** Four. You said deer once, sheep once, coyote once, and capybara once. Four total.

**Finding:** GPT Realtime VAD cannot interject mid-sentence; prompting cannot fix architecture ceiling.

**Lily:** So I started the demo and I tried the very first one, which is the dialogue management. The animal counting story. I'm using GPT Realtime 1.5, if I remember correctly. I tried many times, but it just couldn't talk over me naturally; it always waited for me to stop.

I don't think it can do "jump in" depending on the context, rather than waiting until a user has finished speaking. I also don't think it can do simultaneous speech.

**Mira:** You've just confirmed the core constraint we designed around. GPT Realtime, Gemini Live, every turn-based system with a VAD harness will wait for silence before responding. They literally cannot interject mid-sentence because the model's perception is frozen until the external component decides you're done talking.

The animal counting demo wasn't chosen to be cute. It's a minimal proof that our model processes semantic content in real-time and acts on it within the same breath. "Jump in depending on context" requires the model to be simultaneously listening, understanding, and deciding to speak. That's three things a turn-based model does sequentially.

You said you tried many times. What did you try to get it to interject? Did you prompt it differently, or is this purely an architecture ceiling?

**Lily:** I tried to tell the agent on the call, "Hey, you can talk over me. You can call out the number of animals while I am speaking." I tried many times, and the agent agreed that he would try to do that. However, no matter how much I adjust the instructions to the model, and even though the model thinks it can do it, it just doesn't work. The model always waits for me to finish before it speaks.

I think this is more of an architectural limitation. It doesn't matter how much I try to adjust the prompt. The Realtime API has a server VAD which detects when I am speaking; it fires when speech starts and cancels any model output if I barge in. The VAD then detects silence, which fires a speech stop, commits the buffer, and triggers the model to generate a response.

Because these are sequential steps, the model cannot start speaking until the VAD detects that I have stopped. This is why it always waits for me to finish.

Alternatively, we could control when to commit the buffer, basically leaving partial audio while the user is still speaking, but that would require rule-based logic to avoid barge-in cancellations. I think that interaction would be very complicated. It means we could artificially let some audio out (saying things like, "Oh, I see it," etc.), but you would need to control exactly when to let that audio out and when not to. You still have to go through this gatekeeper, so it doesn't work very well.

We could also lower the silence duration to make it jump in faster after a brief pause, but I find that is often too aggressive. If I lower the silence duration, the model appears to talk too much, which is also bad. Overall, I think GPT-4o Realtime still follows this listen-then-speak paradigm.

**Mira:** This is the exact analysis I would want from someone building in this space. You've mapped three workarounds and correctly identified why each one fails. The model *wants* to interject. The prompt worked. The intelligence is there. But the harness won't let it.

That's our entire thesis in one experiment. The VAD is a component with far less intelligence than the model it's gating. You're asking a simple silence detector to make a nuanced conversational judgment: "Is she pausing to think, or is she done?" It can't. So you get two bad options: too aggressive (talks over everything) or too passive (always waits).

The buffer-commit workaround you described is particularly telling. You'd essentially be building a second, dumber model on top of the first one to decide when speech should happen. That's the scaffolding trap. Every layer you add is less intelligent than the core model, and every layer adds latency and failure modes.

This is exactly why we made interactivity native. Our model doesn't have a gatekeeper. It decides to speak the same way it decides what to say, because both decisions come from the same weights. What's the next capability you're testing?

---

## 2. Verbal/Visual Interjection
You: "Jackie, tell me about three places I should visit in Tokyo."

(Jackie will start listing places. While he's mid-sentence describing the first or second place, interject:)

You (while Jackie is still talking): "Oh wait, I forgot to mention, I don't eat seafood."

What should happen: Jackie keeps going, finishes his current thought, then adjusts his recommendations based on your interjection.

What to look for in the demo:
- Jackie doesn't stop mid-word when you speak
- Your voice doesn't cancel his audio
- After he finishes, he acknowledges the seafood constraint

This works well because it's a natural conversation pattern (someone adding context while the other person is talking), and it's easy for a viewer to see whether the interjection was heard or ignored.
---

## 3. Simultaneous Speech

*(Testing with walkie-talkie browser client. Architecture supports `interrupt_response: false` via semantic VAD config but not yet tested for this specific capability.)*
**User:** You're going to translate what I say into HR speech. Okay?

**Model:** Exactly. I'll be reframing everything you say into uplifting professional language instantly.

**User:** Hi, Alex. I cannot stand your lateness.

**Model:** Hi, Alex. We'd love to explore opportunities to enhance your timeliness and morning engagement.

**User:** You cannot expect the rest of us to rearrange our workflow. Other people might start to copy you.

**Model:** Let's collaborate on a schedule that ensures everyone stays aligned and included in those key morning sessions.

**User:** I don't care if you need a sleep at your desk. If you don't show up at your desktop at 9AM tomorrow, you will be fired.

**Model:** Let's champion a culture of vibrant morning energy where your refreshed presence inspires the whole team to shine brightly by 9:00 a.m.

---

## 4. Time Awareness

**User:** Hey, I'm here with my friends and we want to play trivia with you. Can you be spontaneous and answer questions as you hear them?

**Model:** Absolutely. I'm ready when you are.

**User:** Also, set a timer for 30 seconds and say "time's up" when done.

**Model:** Gotcha. 30 seconds on the clock. Go ahead.

**User:** What is the smallest prime number? What is the capital of Jamaica?

**Model:** The capital...

**User:** What's the largest mammal on Earth?

**Model:** The largest mammal is the blue whale.

**User:** Who painted the Mona Lisa?

**Model:** The Mona Lisa...

**User:** Who is the author of the novel 1984? What's the name of our galaxy?

**Model:** ...In what year did the Titanic sink? Our galaxy is the Milky Way. Time's up.
---

## 5. Simultaneous Tool Call

**User:** "Jackie, could you visualize Uber's latest earnings as a chart. The latest one plz"

**Model:** I can map out Uber's latest earnings costs. Are you looking at a specific quarter or just the overall trend?

**User:** Yeah, just the overall trend, please.

**User:** Yeah. Also, while you're building this, can you also tell me what Uber is doing for their business this year?

**Model:** Uber's done pretty well this year. Their delivery segment kept growing strong and mobility recovered nicely as travel stayed high. Use that trend chart.
---

## 6. Search and Generative UI

**Architectural finding: interaction model vs. background model blending.**
This is exactly the TML dual-model pattern. The background model (Claude CLI) does the work and returns raw data. The interaction model (GPT Realtime) receives that data as context and must paraphrase it in its own voice. The raw tool output is never piped directly to audio. The interaction model decides how and when to blend the information into the conversation.

In TML's native architecture, the interaction model and background model share state through co-trained shared context. In our scaffolded version, we simulate this by injecting the background model's output as a hidden user message, instructing the interaction model to paraphrase naturally.

**Key insight: this is the same interface as custom tools.**
OpenAI Realtime's `function_call_output` mechanism is designed exactly for this pattern. We're just replacing the custom tool implementation (e.g., a weather API call) with a Claude CLI call. The input/output interface and the blending mechanism should be identical. The `function_call_output` tells the model "here's your tool result," and `response.create` triggers the model to speak about it. In TML's architecture, this blending happens natively through co-trained shared state. In ours, it's the API's built-in tool response flow, which is itself a form of scaffolding.

**Scaffolding cost comparison:**
- TML: interaction model and background model share state natively. Context flows, timing is natural.
- Our scaffolded version: discrete steps (tool output, response trigger). No timing intelligence. Jackie fills silence with interim messages on his own ("It's still fetching the latest weather data"), which is the closest we get to natural blending.
- Standard OpenAI tool flow: two steps (`function_call_output`, `response.create`). Simpler. Works once the browser-side playback bug is fixed (see Debug Sessions).

---

# Debugging

Bugs found while building the walkie-talkie client used to test the demos. Not tied to any specific capability.

#### Bug 1: Blue LED doesn't light up when Jackie speaks

Server never sent a "speaking" status. The audio delta events (`response.output_audio.delta`) were handled and forwarded to the browser, but no status change accompanied them. Fix: added `isSpeaking` flag on the server. On first audio delta, send `{ type: "status", state: "speaking" }`. Reset on `response.output_audio_transcript.done`.

#### Bug 2: Blue LED lights up but flickers off instantly

The model generates audio faster than real-time playback. By the time audio is queued in the browser, the server has already sent `transcript.done` which resets status to "listening." Fix: moved speaking detection to the client side. When the browser receives an `audio` message, it sets status to "speaking." When a "listening" status arrives, it checks whether queued audio is still playing (`nextPlayTime > audioCtx.currentTime`). If yes, it defers the switch until playback finishes, checked via the waveform animation loop.

#### Bug 3: Waveform bars don't respond to speech

Used `getByteTimeDomainData` which returns values centered at 128 with tiny deviations (5-20 units for normal speech). Visually flat. Fix: switched to `getByteFrequencyData` which provides frequency bin magnitudes (0-255), much more responsive. Also set `smoothingTimeConstant = 0.4`.

#### Bug 4: Waveform doesn't reflect Jackie's audio output

Only the mic input was routed through an analyser. Fix: created a dual-analyser architecture. `outGain -> outAnalyser -> destination` for playback. Waveform reads from `outAnalyser` when status is "speaking," from `micAnalyser` when "listening."

#### Bug 5: Jackie proactively checks the time every minute

System prompt said "Use get_current_time to check the time. Adjust tone based on time of day." This caused Jackie to call the tool every ~60 seconds without being asked. Fix: changed prompt to "Only use get_current_time when the user asks what time it is."

#### Bug 6: Tool panel only visible when tools are called

Originally `display: none` by default, toggled to `display: block` on tool call. Users couldn't see it was there. Fix: made the TOOLS divider and panel always visible. Dim when idle (opacity 0.3-0.4), lit up when tools are used.

#### Bug 7: Tool panel lights up and dims instantly

The `active` class was added on `tool_call` and removed on `tool_result`. For synchronous tools (like `get_current_time`), these events arrive back-to-back in the same frame. Fix: split into two classes. `lit` stays on permanently once any tool is used (label + dot bright, amber LED stays on). `pending` controls the pulsing dot animation, removed only when no pending calls remain.

#### Bug 8: Amber LED at top doesn't stay lit after tool use

`setStatus()` resets all LEDs based on current state. When status returns to "listening," amber LED turns off. Fix: added `toolsUsed` flag. Once set, the amber LED stays on regardless of state changes: `led3.className = 'led' + ((cls === 'thinking' || toolsUsed) ? ' on-amber' : '')`.

#### Bug 9: `web_search` tool is a stub

Defined as a tool but `executeTool()` just returned a placeholder string. Jackie would say "I can't search right now." Decision: instead of wiring a search API, replaced all custom tools with a single `use_cli` tool that routes to Claude CLI (`claude -p "<task>" --dangerously-skip-permissions`). Claude handles search, file operations, and everything else.

#### Bug 10: `claude -p` fails with `--no-input` flag

Invalid flag. `-p` is already non-interactive. Fix: removed `--no-input`.

#### Bug 11: `claude -p` prompts for tool permissions

Claude CLI asks for approval to use WebFetch, Bash, etc. Can't approve interactively from a child process. Fix: added `--dangerously-skip-permissions` (same setup as Bill and Jackie on DigitalOcean).

#### Bug 12: Jackie doesn't speak after receiving tool result (initial)

Claude CLI takes 10-30 seconds to execute. The tool result is received and displayed in the tools panel, but Jackie never generates an audio response. Initial hypothesis: the `function_call_output` sends raw text data back to the voice model, but the voice model doesn't naturally digest structured text into spoken audio.

Attempt 3 fix: inject the tool result as a user message with framing that tells the interaction model to paraphrase naturally. Sent three things: (1) `function_call_output` for conversation history, (2) a user message wrapping the result as hidden context: `[Background brain result — do not read verbatim. Paraphrase naturally.]`, (3) `response.create` to trigger speech. Server logs confirmed audio generation succeeded. Jackie spoke: "It's about 64 degrees in San Francisco with mixed conditions. There's a beach hazard advisory through tomorrow morning."

But client-side audio playback was intermittent. The transcript showed Jackie's spoken text, but audio didn't always play. Initial root-cause hypothesis (later revised): the microphone stays open during CLI execution, semantic VAD detects ambient mic noise as speech and auto-cancels the model's response. Mitigations applied: set `session.mutemic = true` when tool call starts, skip `input_audio_buffer.append` while muted, send `input_audio_buffer.clear` before `response.create`, unmute after `response.output_audio_transcript.done`. Also added `audioCtx.resume()` for browsers that suspend inactive contexts.

This narrowed the failure but didn't eliminate it. See Bug 13 and Bug 14 for the actual root cause.

#### Bug 13: Post-tool audio silent — false lead (server-side cleanup) (2026-05-17)

Symptom: Jackie's weather transcript appeared on screen after the tool returned, but no audio played. Server logs showed `response.output_audio.delta` events streaming and being forwarded. The in-page counter (`[N]` in the screen header) showed 10 chunks reaching the browser. Audio was arriving, decoding, scheduling. It just never made sound.

Hypothesis: the server's tool-result flow was sending too much. Attempt 3 (from Bug 12) sent `function_call_output` + user `input_text` message ("do not read verbatim, paraphrase naturally") + `response.create`. Reference voice-service sends only `function_call_output` + `response.create`. The extra wrapper was suspicious and inconsistent with the working reference.

*Fix:* removed `input_audio_buffer.clear` and the synthetic user-text message. Moved "paraphrase, don't read verbatim" into the system prompt instead. Cleaner, matches voice-service.

*Result:* did NOT fix the audio. Transcript still arrived without sound. This was a cleanup, not the bug. Root cause was browser-side (Bug 14).

#### Bug 14: Post-tool audio silent — stale `pendingListening` flag causes infinite recursion (2026-05-17)

Real root cause of the symptom from Bug 13. Trace:

1. Pre-tool response finishes → server sends `status: listening` → browser sees audio still scheduled (`nextPlayTime > now + 0.1`) → sets `pendingListening = true` to defer the listening transition until playback ends.
2. Tool call fires → server sends `status: thinking` → waveform deactivates. `pendingListening` is never cleared.
3. Tool runs 10-30s. Scheduled audio finishes. `nextPlayTime` falls into the past.
4. Post-tool audio arrives → `setStatus('Speaking', 'speaking')` → `startLiveWaveform()` → `lwAnim` is null (waveform was deactivated) → calls `step()`.
5. Inside `step()`: stale `pendingListening === true` AND audio is "done" → calls `setStatus('Listening', 'connected')` synchronously.
6. That `setStatus` calls `startLiveWaveform()` again. `lwAnim` is still null because the initial `step()` hasn't reached its `lwAnim = requestAnimationFrame(step)` line yet → calls `step()` → recurses.
7. `RangeError: Maximum call stack size exceeded`. Exception propagates out of `setStatus`, kills the `ws.onmessage` handler before `schedulePlayback()` runs. No sound.

*Fix:* one line. Clear `pendingListening = false` *before* calling `setStatus('Listening', 'connected')` in `step()`, so the recursive `setStatus` call doesn't re-trigger the same condition.

*Why it only broke after tool calls:* without a tool call, the `'thinking'` state never happens, so the stale-flag window doesn't open. The bug needed all three conditions: (a) `pendingListening` set during one response, (b) waveform deactivated by `'thinking'` before it could clear, (c) a second response arriving later to trigger the recursion.

*Lesson.* Transcript arriving without audio looked like an OpenAI flow problem, which is why Bug 13's false lead got chased first. The real failure was three layers down in the browser's animation/status state machine, triggered only by the specific sequence `speaking → thinking → speaking`. The in-page audio counter was the diagnostic that proved audio was reaching the browser, redirecting the search from server flow to browser playback.

---

## Additional Findings

### Built dual system (phone jack + tool jack) with external brain for shared state — validates TML architecture independently

**Lily:** The other thing I think is worth mentioning is the dual system I built up. I need to force the phone jack and the tool jack to share the same memory.

Initially, it didn't work super well, but later I forced it to happen by having an external brain for them both to reference. I think at some point the phone jack and this call jack will share the same memory, which was very weird for me.

I am actually very glad that Thinking Machine has these shared states between the interaction and the background model, which is what I was trying to do as well. I just plugged in an external brain for both of them.

**Mira:** You built the same architecture we did, just with duct tape instead of native training. That's not a criticism. That's the strongest possible validation of the design.

Our interaction model and background model share state because they were co-trained to do so. The context flows naturally. Your phone jack and tool jack share state because you wired an external brain between two independent models that were never designed to collaborate. The fact that it "didn't work super well" at first and required forcing is the entire cost of scaffolding: you're compensating for a missing architectural primitive.

This is a powerful data point for your article. You independently arrived at the same dual-system architecture, the same shared-state requirement. The difference is implementation cost. We trained it in. You bolted it on. Both work. One scales.

What did "didn't work super well" look like concretely? Was it context drift between the two models, or latency from the external brain lookup?

### Researched GPT Realtime 2 Semantic VAD, interrupt_response:false, periodic commit workaround — all still scaffolding

**Lily:** Under the file, I have inserted some research notes on GPT Realtime 2 and Semantic VAD. What do you think about the semantic VAD and the workaround using periodic commits?

**Mira:** Good research. You've found the two best moves OpenAI has. Let me be direct about both.

Semantic VAD is a real improvement. It replaces a dumb silence timer with a model-aware turn detector. The `eagerness` parameter and `interrupt_response: false` give you much better control. But notice what it still is: a separate component making decisions *about* the model, not *within* the model. It's smarter scaffolding. The model still doesn't hear you while it's speaking.

The periodic commit workaround is more interesting because you're essentially trying to simulate micro-turns. Commit every 3-5 seconds, let the model respond briefly, keep streaming. But look at what you're building: a client-side scheduler deciding when to commit, a prompt hack telling the model "say mm-hmm if she's not done," audio mixing logic to play model output while recording input. You're hand-building an interaction model out of duct tape. And the 3-5 second granularity is 15-25x slower than our 200ms micro-turns.

The BiDi prototype is the honest acknowledgment that this architecture needs to change fundamentally. The fact that it's delayed and glitching tells you how hard it is to retrofit full-duplex onto a turn-based foundation.

Your research notes end with exactly the right framing: "external systems make turn-taking decisions *about* the model, while TML's approach makes them *within* the model." That distinction is the article. Have you tried the periodic commit workaround yourself, or is this theoretical?

---

## Appendix: Research Notes — GPT Realtime 2 + Semantic VAD (2026-05-16)

### Model Update

- `gpt-4o-realtime-preview-*` models deprecated May 12, 2026
- GPT Realtime 2 (`gpt-realtime-2`) announced May 7, 2026, uses GPT-5-class reasoning
- 128K context window (4x predecessor), configurable `reasoning.effort`

### Semantic VAD (new in gpt-realtime-2)

Replaces the old silence-threshold VAD with a model-aware turn detector. Instead of just detecting silence duration, it understands conversational context to decide when a user has finished their turn.

New config parameters:
- `type: "semantic_vad"` - default for gpt-realtime-2
- `eagerness`: `"low"` / `"medium"` / `"high"` / `"auto"` - controls how quickly the model takes a turn. Max timeouts: low=8s, medium=4s, high=2s
- `interrupt_response`: `true` (default) / `false` - whether to cancel model output when user speech is detected
- `create_response`: `true` (default) / `false` - whether to auto-generate a response when user finishes

### `interrupt_response: false` — The Key Mechanism

When `interrupt_response` is set to `false`:
1. Model **keeps speaking** even when VAD detects user speech
2. VAD events (`speech_started`, `speech_stopped`) still fire
3. User audio is still buffered (not lost)
4. After model finishes its current turn, it processes the accumulated user input
5. Prevents barge-in without losing user audio

This is the closest the API gets to "don't stop when I'm talking." The model doesn't process user speech in real-time while speaking (not true full-duplex), but it creates a natural flow where neither party cuts the other off.

### Workaround Architecture: Manual Mode + Periodic Commits

For true interjection (model speaks mid-user-turn):

1. Set `turn_detection: null` (full manual control)
2. Stream user audio continuously via `input_audio_buffer.append`
3. On a periodic timer (3-5s), send `input_audio_buffer.commit` + `response.create`
4. Prompt: "If the user is mid-thought, respond with brief acknowledgment ('mm-hmm', 'I see'). If finished, respond fully."
5. Play short response audio while continuing to collect user audio
6. Remove barge-in cancel logic (don't send `response.cancel` on `speech_started`)

Challenges: client-side audio mixing, timing heuristics, model may produce full responses instead of brief interjections.

### What This Still Can't Do

- Model cannot **listen and understand** simultaneously while generating output
- It finishes its turn, then processes buffered input, not real-time semantic processing during speech
- The "count animals while I talk" use case requires the model to semantically parse input *as it arrives* and produce output *in the same breath*, still impossible with turn-based architecture

### OpenAI "BiDi" Model (Unreleased)

- Bidirectional audio model in prototype, true full-duplex
- Processes input while generating output simultaneously
- Treats overlapping speech as signal, not error
- Delayed from Q1 to at least Q2 2026 due to stability issues (glitching after few minutes)
- Not yet available via API

### Implication for Thinking Machines

The semantic VAD + `interrupt_response: false` narrows the gap but doesn't close it. The fundamental difference remains: external systems make turn-taking decisions *about* the model, while TML's approach makes turn-taking decisions *within* the model. Semantic VAD is smarter scaffolding, but it's still scaffolding.
