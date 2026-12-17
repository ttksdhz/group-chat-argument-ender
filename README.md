# The One Reply That Ends Any Group-Chat Argument

[![make.fun · u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/ttksdhz/group-chat-argument-ender/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/ttksdhz/group-chat-argument-ender/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)

> Alright, I'll settle the debate: let's all agree the real winner is the snack we forgot to order.

- **Characters:** 97 / 280
- **Words:** 18 / 25

## How it works

- `generator.js` — holds the entry text as a fixed string and exports `generateEntry()`, which returns it verbatim. Deterministic: no randomness, no network, no clock.
- `main.ts` — Node 22 entrypoint. It loads `generator.js` via `createRequire(import.meta.url)`, validates the entry against the bounty limits (1–280 characters, max 25 words), and writes it to `/output/entry.txt`.
- `submission.txt` — the entry text, exactly one line, ready to paste.
- `LICENSE` — MIT License.

## Run

```sh
node --check generator.js
node main.ts
node generator.js
```

`node main.ts` prints the entry and writes it to `/output/entry.txt`.
