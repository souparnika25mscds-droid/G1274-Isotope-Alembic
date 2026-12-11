# G1274: Isotope Alembic

A 2D HTML5 Canvas and JavaScript arcade alchemy game set inside glowing cyclotron containment rings. Capture unstable vapor fractions before their half-life expires, manage flask temperature, avoid decaying particle trails, and distill pure elixirs across five distinct chambers.

## Project Structure

- `index.html` — Game shell, HUD instrument panel, canvas stage, and screen overlays.
- `style.css` — Dark navy/black neon laboratory theme with responsive desktop/mobile layout.
- `game.js` — HTML5 Canvas engine, Web Audio synthesizer, `localStorage` save system, and reusable classes (`CyclotronRing`, `Alembic`, `Isotope`, `Flask`, `Player`, `Vapor`, `ParticleTrail`, `ParticleSystem`).
- `assets/` — Generated SVG logo (`logo.svg`) and pure elixir icon (`elixir.svg`).
- `README.md` — Project documentation and local running instructions.

## Game Objective

1. Steer your **Alembic Flask** to capture glowing **Pure Vapor** (`ISO-12` Cyan, `ISO-24` Violet, `ISO-88` Magenta) while avoiding **Amber Contaminants** and **Decay Hazards**.
2. Watch each isotope's **Half-Life** ring and HUD meter—pure isotopes decay into contaminants if held too long.
3. Dock at any active **Alembic Chamber** and press `Space` (or click) to condense your cargo into **Pure Elixirs** and build your **Combo Multiplier**.
4. Clean batches extend the cycle timer. Keep flask temperature below `100%` using passive cooling or active venting (`E`).

## Five Playable Levels

1. **Level 1 – First Distillation**: Beginner tutorial chamber with a single alembic unit, one cyclotron ring, slow vapor, and no moving decay trails.
2. **Level 2 – Isotope Chain**: Dual alembic units, multiple vapor fractions (`ISO-12`, `ISO-24`), half-life decay timers, combo chaining, and basic decay trails.
3. **Level 3 – Cycling Reactor**: Three alembic units, faster vapor, moving particle trails, and a required `×2` clean combo chain.
4. **Level 4 – Decay Overdrive**: Dual-core cyclotron rings, rapidly decaying `ISO-24`/`ISO-88` fractions, faster moving trails, high thermal risk, `2` integrity pips, and `×3` combo requirement.
5. **Level 5 – Pure Elixir Master**: Four interconnected alembic chambers, all isotope types, rapid decay, route-blocking trails, and final pure elixir isolation.

## Controls

- `W` `A` `S` `D` or `↑` `←` `↓` `→`: Steer flask / adjust alembic pressure (`W`/`S` while docked)
- `Mouse`: Steer flask toward pointer (toggleable in Settings)
- `Space` or `Click`: Condense cargo when docked at an alembic chamber
- `E`: Actively cool flask (`-18%` temperature)
- `P` or `Esc`: Pause / Resume

## Running Locally

Start any static HTTP server in the project directory:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
