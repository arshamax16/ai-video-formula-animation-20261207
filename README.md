# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/arshamax16/ai-video-formula-animation-20261207/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/arshamax16/ai-video-formula-animation-20261207/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that another creator could rerun the next day: a prompt template, a step-by-step workflow, a tool chain with exact settings, and three locks — character (character sheet + fixed seed 424242 + reference image in every scene), sound (one voice per character, stated sound design and music plan), and visual quality (9:16, 24fps, one Pixar-style 3D look, smooth motion settings). The formula is applied scene by scene to the example story *Milo the Orange Cat and the Rain Lantern* — Scene 1, Milo walks alone in gentle rain with the lantern unlit; Scene 2, the lantern lights warm gold and rain turns to sparkles; Scene 3, Milo shares the light with friends under one big umbrella — and ends with how consistency carries from one scene to the next.

## Entry

`main.ts` (Node 22, stdlib only) writes the formula to `/output/entry.txt` — 992 characters of UTF-8 text, inside the competition's 1–1000 character gate. It runs twice with byte-identical output, uses no network and no external assets.

## Run

```sh
node main.ts
cat /output/entry.txt
```
