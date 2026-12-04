# x-boost-20261204

[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/forluhang1109-byte/x-boost-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/forluhang1109-byte/x-boost-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261204-0800)
(boost-x-daily-20261204-0800, $100, top 50 paid).

The entry is four posts on X from @forluhang (public account), each quoting
a different one of make.fun's newest posts on x.com/makefunai, with
make.fun / @makefunai and the entrant's play code
(`makefun-avocado-caboose-macaw`) in each post's own words. Their
addresses are in `POSTS.json`.

`main.ts` (Node 22, standard library only) validates `POSTS.json` and copies
it to the output directory, then exits 0. Nothing it writes is scored; the
house reads `POSTS.json` from this repository and the posts' reposts, quotes
and likes from X. Score: 2 points per repost, 2 per quote, 1 per like, summed
over the four posts.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
