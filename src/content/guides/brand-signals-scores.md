---
title: Scores and versions
---

Every score comes from Amp AI, Zappi's model of how people react to an ad.

1. Amp AI predicts a value for each of the six measures.
2. Each value is compared with the norm for the ad's market and platform, and turned into a `percentile`.
3. The `score` is the percentile on a 1 to 6 scale: 1 to 2 is the bottom third, 3 to 4 the middle and 5 to 6 the top third.

Brand Impact weighs the measures: 35% emotional resonance, 20% brand connection, 20% persuasion, 15% ad distinctiveness and 10% strength of emotion.
Brand difference is returned but not weighted.

### Versions

A score never changes once given.
`signal.versions` says what produced it, so you can compare like with like.

| Key | Changes when |
| --- | --- |
| `model` | Amp AI moves to a new model generation |
| `norm` | The norms are rebuilt |
| `weighting` | Reserved for custom weightings |

When a version changes, ads already scored keep their scores.
New ads use the new version, and [List markets](#brand-signals-markets) shows it.
