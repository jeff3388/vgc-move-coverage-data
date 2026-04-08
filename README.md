# VGC Move Coverage Data — Competitive Move Data & Type Coverage for Regulation G

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Last Commit](https://img.shields.io/github/last-commit/twjojo/vgc-move-coverage-data)
![Stars](https://img.shields.io/github/stars/twjojo/vgc-move-coverage-data)

A structured dataset of **competitive VGC moves** for Regulation G (2025 season). Covers spread moves, priority moves, status moves, and type coverage — in JSON format for developers and analysts.

---

## Contents

- [Spread Moves](#spread-moves)
- [Priority Moves](#priority-moves)
- [Status & Support Moves](#status--support-moves)
- [Coverage Moves by Type](#coverage-moves-by-type)
- [Move Data JSON](#move-data-json)
- [Type Coverage Matrix](#type-coverage-matrix)

---

## Spread Moves

Moves that hit **both opponents** simultaneously (damage reduced to 75% in doubles):

| Move | Type | BP (raw) | BP (after ×0.75) | Accuracy | Notable Users |
|------|------|---------|-----------------|----------|--------------|
| Earthquake | Ground | 100 | 75 | 100% | Koraidon, Groudon, Garchomp |
| Rock Slide | Rock | 75 | 56.25 | 90% | Groudon, Koraidon, Landorus-T |
| Blizzard | Ice | 110 | 82.5 | 70% (100% in Hail/Snow) | Kyogre, Calyrex-Ice |
| Heat Wave | Fire | 95 | 71.25 | 90% | Torkoal, Gouging Fire, Ninetales |
| Bleakwind Storm | Flying | 100 | 75 | 80% | Tornadus |
| Discharge | Electric | 80 | 60 | 100% | Miraidon, Iron Hands |
| Hyper Voice | Normal | 90 | 67.5 | 100% | Farigiraf, Sylveon |
| Petal Blizzard | Grass | 90 | 67.5 | 100% | Rillaboom (rare) |
| Dazzling Gleam | Fairy | 80 | 60 | 100% | Flutter Mane, Zacian |
| Astral Barrage | Ghost | 120 | 90 | 100% | Calyrex-Shadow |
| Origin Pulse | Water | 110 | 82.5 | 85% | Kyogre |
| Precipice Blades | Ground | 120 | 90 | 85% | Groudon |
| Surging Strikes | Water | 25×3 | 56.25 | 100% | Urshifu-RS (bypasses Protect) |
| Collision Course | Fighting | 100 | 75 | 100% | Koraidon (+boosted vs super effective) |
| Electro Drift | Electric | 100 | 75 | 100% | Miraidon (+boosted vs super effective) |

> **Doubles Spread Rule:** All moves targeting both opponents deal 75% damage. Single-target moves deal 100%.

---

## Priority Moves

Moves with positive priority act before normal-speed moves in the same turn:

| Move | Type | Priority | BP | Effect | Top Users |
|------|------|----------|----|--------|-----------|
| Fake Out | Normal | +3 | 40 | Causes flinch (first turn only) | Incineroar, Rillaboom, Weavile |
| Extreme Speed | Normal | +2 | 80 | — | Dragonite, Arcanine |
| Aqua Jet | Water | +1 | 40 | — | Palafin, Azumarill |
| Bullet Punch | Steel | +1 | 40 | — | Scizor, Metagross |
| Grassy Glide | Grass | +1 (on terrain) | 70 | Only priority on Grassy Terrain | Rillaboom |
| Sucker Punch | Dark | +1 | 70 | Fails if target doesn't attack | Kingambit, Incineroar |
| Quick Attack | Normal | +1 | 40 | — | Various |
| Shadow Sneak | Ghost | +1 | 40 | — | Mimikyu |

> **Blocked by:** Prankster Thunder Wave / Tailwind have +1 priority. Armor Tail (Farigiraf) and Queenly Majesty block all priority moves from opponents.

---

## Status & Support Moves

High-impact non-damaging moves in VGC:

| Move | Type | Priority | Effect | Top Users |
|------|------|----------|--------|-----------|
| Tailwind | Flying | 0 | Double team speed for 4 turns | Tornadus, Whimsicott |
| Trick Room | Psychic | -7 | Reverse speed order for 5 turns | Cresselia, Porygon2, Farigiraf |
| Spore | Grass | 0 | 100% sleep (blocked by Safety Goggles) | Amoonguss |
| Rage Powder | Bug | +2 | Redirect opponent moves to self | Amoonguss |
| Follow Me | Normal | +3 | Redirect opponent moves to self | Indeedee-F |
| Parting Shot | Dark | 0 | -1 Atk/-1 SpA on target then switch | Incineroar |
| Helping Hand | Normal | +5 | +50% damage to partner's move | Indeedee-F, Farigiraf |
| Protect | Normal | +4 | Full immunity for 1 turn | All Pokémon |
| Wide Guard | Rock | +3 | Block spread moves for 1 turn | Various |
| Quick Guard | Fighting | +3 | Block priority moves for 1 turn | Various |
| Encore | Normal | 0 | Force opponent to repeat last move | Whimsicott |
| Taunt | Dark | 0 | Prevent status moves for 3 turns | Tornadus, Incineroar |
| Icy Wind | Ice | 0 | -1 Speed to both targets | Various |
| Electroweb | Electric | 0 | -1 Speed to both targets | Various |

---

## Coverage Moves by Type

The most-used coverage moves for filling type gaps in VGC teams:

### Fire Coverage
```
Flare Blitz   — 120 BP physical, 1/3 recoil     (Incineroar, Koraidon, Arcanine)
Heat Wave     — 95 BP spread, 10% burn           (Torkoal, Ninetales, Gouging Fire)
Overheat      — 130 BP special, -2 SpA           (Torkoal)
Sacred Fire   — 100 BP physical, 50% burn        (Ho-Oh)
```

### Ground Coverage
```
Earthquake        — 100 BP spread, hits underground  (Groudon, Garchomp)
Precipice Blades  — 120 BP spread, 85% accuracy      (Groudon only)
High Horsepower   — 95 BP physical, solid accuracy   (Koraidon, Mudsdale)
Stomping Tantrum  — 75 BP, doubles if last move failed (Various)
```

### Ice Coverage
```
Ice Beam    — 90 BP special, 10% freeze    (Kyogre, Cresselia)
Blizzard    — 110 BP spread, 100% in snow/hail (Kyogre, Calyrex-Ice)
Icicle Crash — 85 BP physical, 30% flinch  (Chien-Pao, Baxcalibur)
```

---

## Move Data JSON

```json
[
  {
    "name": "Fake Out",
    "type": "Normal",
    "category": "Physical",
    "bp": 40,
    "accuracy": 100,
    "priority": 3,
    "target": "single",
    "effect": "Always flinches. Only works on the first turn the user is in battle.",
    "vgcUsage": "78%",
    "topUsers": ["Incineroar", "Rillaboom", "Weavile"]
  },
  {
    "name": "Tailwind",
    "type": "Flying",
    "category": "Status",
    "bp": 0,
    "accuracy": null,
    "priority": 0,
    "target": "ally-side",
    "effect": "Doubles speed of all allies for 4 turns.",
    "vgcUsage": "48%",
    "topUsers": ["Tornadus", "Whimsicott", "Scream Tail"]
  },
  {
    "name": "Trick Room",
    "type": "Psychic",
    "category": "Status",
    "bp": 0,
    "accuracy": null,
    "priority": -7,
    "target": "field",
    "effect": "Reverses move order for 5 turns. Slowest acts first.",
    "vgcUsage": "24%",
    "topUsers": ["Cresselia", "Porygon2", "Farigiraf", "Hatterene"]
  },
  {
    "name": "Precipice Blades",
    "type": "Ground",
    "category": "Physical",
    "bp": 120,
    "accuracy": 85,
    "priority": 0,
    "target": "both-opponents",
    "spreadMult": 0.75,
    "effectiveBP": 90,
    "vgcUsage": "8%",
    "topUsers": ["Groudon"]
  }
]
```

---

## Type Coverage Matrix

Which types each offensive type hits super-effectively (2×):

```
Fire     → Grass, Ice, Bug, Steel
Water    → Fire, Ground, Rock
Electric → Water, Flying
Grass    → Water, Ground, Rock
Ice      → Grass, Ground, Flying, Dragon
Fighting → Normal, Ice, Rock, Dark, Steel
Poison   → Grass, Fairy
Ground   → Fire, Electric, Poison, Rock, Steel
Flying   → Grass, Fighting, Bug
Psychic  → Fighting, Poison
Bug      → Grass, Psychic, Dark
Rock     → Fire, Ice, Flying, Bug
Ghost    → Psychic, Ghost
Dragon   → Dragon
Dark     → Psychic, Ghost
Steel    → Ice, Rock, Fairy
Fairy    → Fighting, Dragon, Dark
```

---

## How to Use

```bash
git clone https://github.com/twjojo/vgc-move-coverage-data
cd vgc-move-coverage-data

# List all spread moves
node cli.js --spread

# List priority moves
node cli.js --priority

# Check type coverage for a move
node cli.js --coverage fire

# Find moves that hit a specific type super-effectively
node cli.js --hits-super dragon
```

---

## Related Tools

- [VGC damage calculator](https://pokestats.cc/pokedex/damage-calculator) — Calculate exact damage for any move at Level 50, including spread move modifier
- [Pokemon type chart](https://pokestats.cc/pokedex/type-chart) — Full Gen 9 type effectiveness reference

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add moves, update usage data, or fix accuracy values.

---

## License

MIT License.
