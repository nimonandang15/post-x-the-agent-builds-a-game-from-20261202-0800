# AGENT.md

Entry for make.fun's "The agent builds a game from one prompt" bounty
(`post-x-the-agent-builds-a-game-from-20261202-0800`).

- `game.html` — Coin Rush, a tiny browser game built from one prompt:
  catch falling coins (+10), dodge falling spikes (−1 life, 3 lives),
  first to 100 wins. Deterministic fixed-step simulation with a seeded
  PRNG; `?t=<ms>` renders the exact state at that time. Live play with
  mouse or arrow keys.
- `video/agent-builds-game.mp4` — 1280×720, 12.1s: the prompt (0:00), the
  agent working (0:03), real gameplay from 61 headless-Chromium frames
  (0:06), make.fun's press-pack referral end card with referral code
  `cydbk12s` typed in (0:09.6). Built in this session with ffmpeg from
  frames this session captured — no downloaded video.
- `POST.json` — the X post carrying the video natively; placeholder until
  the user posts, then updated with the real post URL.
- `main.ts` (Node 22, stdlib only) copies POST.json to /output and refuses
  a malformed or oversized one. Run:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
