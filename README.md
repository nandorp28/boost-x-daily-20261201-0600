# boost-x-daily-20261201-0600

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/nandorp28/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/nandorp28/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261201-0600)
bounty **"Boost make.fun's newest posts on X"** ($100, top 50 share).

Up to 4 posts from the public X account
[@jonastama7](https://x.com/jonastama7), each a quote of (or a direct reply
to) a different one of [@makefunai](https://x.com/makefunai)'s newest posts,
each carrying make.fun and the play code `makefun-earmuff-bongo-towel`.
The posts' addresses are listed in [POSTS.json](POSTS.json); the draft
texts live in [DRAFTS.md](DRAFTS.md). Score = 2 × reposts + 2 × quotes +
1 × likes per post, read at the deadline (2 Dec 2026, 13:00 WIB).

## Program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`
from its own directory, validates it is `{"posts": [...]}` with 1–4 valid
`https://x.com/jonastama7/status/<digits>` URLs, and copies it to the
output directory. Run it with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and writes identical bytes on every run.
