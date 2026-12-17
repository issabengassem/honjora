# Bracket and playback verification

[Per-reader availability and source table](audio.md#library-by-reciter) · [CSV](audio.csv) · [Text retrieval](build.txt)

The two complete tournament runs simulate playback. The separate live Chrome duel streamed Ali Jaber 6:162–163 and Abdul Basit 55:1–6 to completion. The earlier range checks decoded samples of 471 tournament files and 1,036 library tracks. They did not verify every second. The final build reused the previously fetched and hash-checked Arabic counts after Node DNS resolution failed.

An initial failure fixture tried to block requests but Chrome still entered playback. The revised fixture rejects play() directly. An exploratory PowerShell probe also timed out matching a Unicode check mark despite successful playback. The live Playwright test below uses UTF-8.

## Playwright and production build stdout

```text

Running 16 tests using 2 workers

  ok  1 tests\counter.spec.ts:6:1 › 176 verse ranges and timed boundaries (261ms)
  ok  3 tests\counter.spec.ts:28:1 › champion and lifetime show the same recitation reference (12.8s)
  ok  4 tests\counter.spec.ts:57:1 › letter counts and weighted credit exclude zero playback (380ms)
1500 640 vote bottom 438
1366 768 vote bottom 516
1024 600 vote bottom 438
375 812 vote bottom 640
375 667 vote bottom 515
360 640 vote bottom 499
320 568 vote bottom 473
  ok  5 tests\fit.spec.ts:2:1 › tree and both vote controls fit without scrolling (3.7s)
  ok  6 tests\fit.spec.ts:42:1 › failed playback cannot unlock a vote or arrow key (2.4s)
  ok  7 tests\game.spec.ts:4:1 › four distinct timed passages per reciter (475ms)
  ok  2 tests\access.spec.ts:3:1 › accessibility (23.4s)
  ok  9 tests\library.spec.ts:7:1 › full chapter catalog covers each reader (166ms)
  ok 10 tests\library.spec.ts:27:1 › favourites, bilingual search, seek, speed, repeat and skip (4.1s)
  ok 11 tests\mobile.spec.ts:8:3 › mobile swipe both ways Arabic (3.8s)
  ok 12 tests\mobile.spec.ts:8:3 › mobile swipe both ways English (3.1s)
  ok 13 tests\player.spec.ts:4:1 › Ali Jaber queue, pause, lock and next appearance (2.9s)
  ok  8 tests\game.spec.ts:19:1 › seeding and progression (20.9s)
  ok 14 tests\game.spec.ts:103:1 › listen and keyboard (5.0s)
  ok 15 tests\game.spec.ts:125:3 › finish 16 (22.8s)
  ok 16 tests\game.spec.ts:125:3 › finish 32 (48.6s)

  16 passed (2.0m)


Running 1 test using 1 worker

206 https://everyayah.com/data/Ali_Jaber_64kbps/006162.mp3
206 https://everyayah.com/data/Ali_Jaber_64kbps/006163.mp3
completed 1 can vote false
206 https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055001.mp3
206 https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055002.mp3
206 https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055003.mp3
206 https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055004.mp3
206 https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055005.mp3
206 https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055006.mp3
completed 2 can vote true
  ok 1 tests\audio.spec.ts:52:1 › live voting gate (1.6m)

  1 passed (1.6m)

▲ Next.js 16.5.2 (webpack)
✓ Running next.config.ts took 370ms

  Creating an optimized production build ...
✓ Compiled successfully in 12.7s
  Running TypeScript ...
  Finished TypeScript in 2.0s ...
  Collecting page data using 5 workers ...
  Generating static pages using 5 workers (0/4) ...
  Generating static pages using 5 workers (1/4) 
  Generating static pages using 5 workers (2/4) 
  Generating static pages using 5 workers (3/4) 
✓ Generating static pages using 5 workers (4/4) in 1201ms
  Finalizing page optimization ...
  Collecting build traces ...

Route (app)
┌ ○ /
├ ○ /_not-found
└ ○ /icon.svg


○  (Static)  prerendered as static content



```
