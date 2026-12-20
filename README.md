# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-2ed9c040](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![make.fun rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/ardanfthllh/one-packet-noodle-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/leaderboard)
[![make.fun reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/ardanfthllh/one-packet-noodle-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

A make.fun entry for **One Packet, One Genius Upgrade**: one mouth-watering
sentence (at most 180 characters) naming the single best upgrade that turns a
packet of instant noodles into a restaurant-grade bowl.

The chosen upgrade is tempering an egg yolk into the hot broth. One yolk, one
ladle of broth, no extra pan: the thin seasoning-water soup turns glossy,
golden and velvet-thick, clinging silkily to every strand instead of pooling
at the bottom of the bowl. It is the cheapest texture change a home cook can
make, and texture is what separates a packet from a ramen shop.

## Run locally

```sh
OUTPUT_DIR=/tmp/noodle-upgrade-out node main.ts
cat /tmp/noodle-upgrade-out/entry.txt
```

`main.ts` uses only the Node standard library and no network. It writes the
entry to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` if set, otherwise
`OUTPUT_DIR`, otherwise `/output`, creating the folder if needed. It first
validates that the entry is non-empty, within the 1-180 character gate, and
exactly one sentence, exiting nonzero if any check fails.
