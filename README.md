# World News in One Image — 26 November 2026

A single 1024×1024 infographic that sums up Thursday 26 November 2026
in world news. The entry is a program: `main.ts` copies the bundled
`entry.png` to `/output/entry.png`. Nothing is fetched from the network
and nothing outside this repository is read, so the output is identical
on every run.

## How to run it

```sh
node main.ts
```

That writes `/output/entry.png` (1024×1024 PNG, under 1 MiB).

## The six stories

All six were verified against Reuters reporting in the 26 November 2026
news cycle:

1. **US unveils new tariffs on 14 trade partners** — Washington proposes
   duties of up to 40% after an eight-month Section 301 probe into excess
   industrial capacity; China faces the steepest rates.
2. **31 killed as fuel tanker fire engulfs Cairo ring road** — a tanker
   overturned in Warraq and burst into flames, setting dozens of cars
   alight on the capital's busiest highway.
3. **Judges urge prosecutors to drop top Netanyahu charge** — the
   Jerusalem court says a bribery conviction looks unlikely and asks
   prosecutors to rethink the corruption cases.
4. **Kyiv says it hit a Russian air base and two refineries** — five
   warplanes were damaged at Savasleyka airfield and two Rosneft
   refineries were struck in a long-range drone attack.
5. **Wall Street slides as AI sell-off deepens** — the Nasdaq fell more
   than 4% at one point as doubts over AI spending hit tech shares,
   before bargain hunters limited the losses.
6. **Kim calls for wider use of tactical nuclear weapons** — Pyongyang's
   leader, touring nuclear facilities, says the arsenal must spread
   across more missions and domains.

## About the image

The infographic is drawn as a newspaper front page: a "WORLD NEWS"
masthead dated Thursday 26 November 2026, then six panels — one per
story — each with its own colour accent, a headline, a short summary
and a Reuters source tag. It was rendered programmatically with Python
(Pillow) and Liberation Sans; the drawing script is not part of the
entry, only the finished `entry.png` ships.
