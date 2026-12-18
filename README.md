# BATTLESHIP — Operation Nightfall · Fleet Command v5

**Play it:** https://shenvecthor.github.io/battleship/

A cinematic 3D take on the classic naval guessing game. Deploy your fleet, hunt the enemy across a 10×10 grid, and finish the war with a three-stage terminal payload that draws the defeated sea into a blazing core.

This is the next generation of [Operation Nightfall](https://github.com/shenvecthor/battleship-operation-nightfall). The rules you know are unchanged. Nearly everything around them has been rebuilt: living 3D theatres with their own scenery and weather, a Fleet Review hangar, customisable ships and rockets, a full cinematics suite, and a replayable finale.

Play **solo against the Admiral AI**, or **challenge a friend online** with a 4-digit room code. No install, no account and no build step. Open the page in a modern browser and play.

---

## What's new in v5

| | Operation Nightfall (original) | Fleet Command v5 |
|---|---|---|
| **Theatres** | Dusk ocean with island silhouettes | Four fully realised theatres. Each has 3D islands, ridges and palm groves, a procedural sky with wind-driven clouds, and island reflections in the water |
| **Weather** | Static | Dynamic local weather: rain, lightning and rolling thunder at Nightfall, sunshowers and rainbows in the Caribbean, snow and mist on the Icelandic Shelf, ash and sparks over the Volcanic Rift |
| **Wildlife** | — | Seabird flocks that bank, dive and scatter when shots land |
| **Water** | Animated shader ocean | Shots and sinkings send waves across the grid and into the open sea. Tap the water to make your own ripples |
| **Battle board** | Flat tactical boards | Floating steel sections frame the sea, and the grid follows the surface. Teal marks your side, amber marks enemy waters |
| **Ships** | Five warship models | Five redesigned classes you can inspect up close in the new **Fleet Review** hangar |
| **Customisation** | — | Choose your fleet design and the rockets you see, with a launch-sound preview |
| **Finale** | Nuclear strike | **Terminal payload** in three stages. Seawater lifts in cubes, the defeated field is pulled into a blue-white core, and a pressure front breaks into a crown of spray that reveals a cooling seabed around the surviving fleet. Then **replay it** and steer the camera throughout |
| **Replays** | — | **Ship replay** after every sinking, on either side, plus the full terminal-payload replay on the results screen |
| **Cinematics** | Hit cam | Hit cam, bullet-time, finishing-strike camera, cinematic explosions, impact flashes, camera shake and anime impact frames, each switchable on its own |
| **Camera** | Orbit and zoom | Orbit, pan and zoom on desktop and touch, plus Fleet, Enemy, Top-down, Horizon and Overview views |
| **Fallback** | 3D only | A 2D tactical view with animated artwork starts automatically when WebGL is unavailable |
| **Accessibility & comfort** | — | Reduced motion, performance mode, separate ocean and weather volume, and fullscreen (press **F**) |

---

## The classic game, faithfully kept

- 10×10 boards labelled A–J and 1–10: your fleet to port, enemy waters to starboard.
- The classic fleet: **Carrier 5 · Battleship 4 · Cruiser 3 · Submarine 3 · Destroyer 2**.
- Strict alternating turns: one missile each, and hits don't earn extra shots.
- Enemy ships stay hidden until they're sunk.

Ship designs, deck fittings and rocket styles are cosmetic only. Scoring, turn order and ship lengths never change.

## Game modes

### Solo vs. Admiral AI
Works fully offline. Pick an enemy doctrine, or leave it classified:

- **Probability Hunter**
- **Checkerboard Sweep**
- **Sector Patrol**
- **Unpredictable Roamer**
- **Adaptive Commander**

### Two-player online
- Create a battle room to get a **4-digit code** and an invite link. Your friend opens the link or types in the code.
- The **Fleet register** lists live battles. Public rooms take **Ask to battle** requests, which the host accepts or declines. Private rooms are code-only.
- Both commanders deploy at the same time. The battle starts once both fleets are locked in.
- Your ship positions are never sent to your opponent's browser. The player being fired on rules on each shot.
- Refreshing rejoins the match. If your opponent drops, you can wait for them or **Claim Victory** after a grace period.
- Instant rematch in the same room.

Online play needs an internet connection and uses Firebase Realtime Database. Both players should be on the same release. Before upgrading a live deployment, read `FIREBASE-REVIEW.md` and publish the matching `firebase-rules.json` in **Realtime Database → Rules**. Start a new room after upgrading.

## Theatres

Pick a theatre in Battle Setup.

| Theatre | Setting |
|---|---|
| **Nightfall** (default) | The original dusk ocean, now with a lighthouse, rain, lightning and rolling thunder |
| **Caribbean** | Trade winds, white sand and cobalt shallows. Palms, sandbars, terns over the reef and sunshowers |
| **Icelandic Shelf** | Glacial peaks under the northern lights. Ice floes, with snow and mist on the wind |
| **Volcanic Rift** | Molten basalt, burning skies and a restless caldera. Ash and sparks rise from the crater |

## Mods

Turn on the optional mods in Battle Setup. Each commander may spend up to six per match.

| Mod | Uses | What it does |
|---|---|---|
| ✶ **Act of God** | 1 | One opening guess before any shot has been fired. A golden gate opens over the target and strikes every section of the ship in turn, then a deck-wide blast tears the hull apart. A miss still spends the attempt |
| ☢ **Recon Nuke** | 1 | Live strike on one cell, and reveals whether the eight cells around it hold contact or open water |
| ☰ **Rolling Thunder** | 1 | Mark five sectors. One falls each turn in place of your normal shot. Doesn't count against your six |
| ◉ **Sonar Sweep** | 2 | Counts how many hull cells sit in one row or column, without revealing positions. Costs your turn. Arm it and hover over enemy waters to see the lit strip of ten cells; press **R** to swap row/column without moving the pointer |
| ◈ **Aegis Interceptor** | 1 | Shields one of your ships from the next ordinary missile that would hit it. The round is cut apart in midair and the targeted square stays open for another shot |
| ⌾ **Decoy Buoy** | 1 | A fake hit on an empty cell of your grid, revealed after the enemy's next shot. Free action |
| ✚ **Damage Control** | 1 | Repairs one hit on a ship that's still afloat. Your opponent is told which cell. Free action |
| ⇄ **Scuttle & Reposition** | 1 | Moves one undamaged ship to open water. Your opponent learns that a hull moved, but not which one or where. Free action |

## Controls

| Action | Desktop | Touch |
|---|---|---|
| Orbit the camera | Drag | One finger |
| Pan | Shift-drag or right-drag | Two fingers |
| Zoom | Scroll wheel | Pinch |
| Rotate ship during deployment | **R** | Rotate button |
| Enter coordinates | **/** (when the console is visible) | — |
| Fullscreen | **F** or the corner icon | Corner icon |
| Leave Fleet Review or a replay | **Esc** | Return / Back button |
| Make a ripple | Click open water | Tap open water |

Turn on Hit cam and the finishing-strike camera to see the special camera moves for Act of God and Aegis.

The moon button changes the lighting. The Field Manual and the Mods briefing in the game cover everything in detail.

## Replays

- **Ship replay:** after either side loses a ship, a small **Replay** button appears near the upper right of the board. Its ring counts down 15 seconds, and the next shot clears it straight away. In solo play the AI waits for the replay to finish. Online, an incoming shot ends playback so you can watch it land.
- **Terminal replay:** after a terminal strike, either player can choose **Replay Terminal Payload** on the Victory or Defeat screen, as often as they like. Orbit, pan or zoom while it plays. It runs locally and never changes scores. Only a terminal strike unlocks this replay, and it clears when you leave, reload or start another match.

The terminal payload needs **Cinematic explosions** turned on. **Reduced motion** keeps the shorter finish.

## Fleet Review and battle damage

In **Fleet Review**, cycle ship designs — Admiralty, Wraith, Regent and Red Comet — with the upper arrows or Up/Down. Your pick carries into battle and is saved. Use the lower arrows or Left/Right to change which ship class you're inspecting. **Test hit** damages one more section so you can preview the battle-damage model; **Restore hull** resets it.

In battle, a hit tears away plating and exposes the frame, and the ship lists as sections fail. **Damage Control** repairs the selected square. Enemy hits show debris without revealing the ship's heading or undamaged sections. With cinematic explosions on, the final hit on a ship splits its hull; reduced motion uses a quieter sinking sequence. The last ship in a match still triggers the terminal payload.

## Settings at a glance

- **Designs:** fleet and rocket styles, with a launch-sound preview.
- **Graphics:** theatre scenery, local weather (Dynamic, Light or Off), interactive water and performance mode.
- **Cinematics:** hit cam, bullet-time and the finishing-strike camera.
- **Combat FX:** cinematic explosions, impact flashes, camera shake and anime impact frames (All hits, Finishers or Off).
- **Interface:** reduced motion.
- **Audio:** ocean and weather volume.

Your choices are saved in your browser when site storage is available.

---

## Running it

### On GitHub Pages
The game is served from `index.html` at the root of this repo. In **Settings → Pages**, set the source to *Deploy from a branch*, choose `main` and `/ (root)`, and save.

### Locally
Download or clone the repo and open `index.html`. Solo play works offline. When opened straight from disk (`file://`), the game uses the copies of the theatres and mods embedded in the HTML. When served over HTTP(S), it loads the `scenes/` and `mods/` folders. To test the hosted behaviour locally:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

WebGL is needed for 3D. The 2D tactical view takes over automatically without it.

## Project structure

```
index.html            The game: engine, renderers, UI, the Nightfall theatre and embedded offline copies
scenes/
  index.js            Theatre registry (the order shown in the picker)
  caribbean.js
  iceland.js
  volcanic.js
mods/
  index.js            Standard import path; re-exports the registry below
  index(1).js         Mod registry (the order shown on the mod bar)
  act-of-god.js  aegis.js  damage-control.js  decoy-buoy.js
  recon-nuke.js  rolling-thunder.js  scuttle.js  sonar-sweep.js
rebuild.py            Refreshes the embedded module copies inside index.html
firebase-rules.json   Realtime Database security rules for online play
FIREBASE-REVIEW.md    Notes on the rules: what they enforce, rollout steps and known limits
test_firebase.py      Local rule tests, run against a Realtime Database emulator
```

### Editing theatres and mods
Theatres are plain data objects that both the 3D and 2D renderers read. Mods are plain objects that describe which cells a shot covers and what the shooter is told. The game handles state, rendering and networking. The full contract is documented at the top of `scenes/index.js` and `mods/index(1).js`.

To add a new one, write the file, import it in the registry, and add it to the exported list. Then refresh the offline copies:

```bash
python rebuild.py
```

Python 3 is only needed for this step. The game itself doesn't need Python. Don't rename the `id` of a theatre or mod that's already in use: it's sent over the network, so changing it would break matches in progress.

---

## Credits

Built on nostalgia for the 1967 Milton Bradley classic and the pencil-and-paper *Salvo* games that came before it. The ship models are original designs, and hull numbers are decorative. Fonts: Barlow and DM Mono (SIL Open Font License). 3D rendering by three.js.

The impact effects use brief contrast changes, drawn impact frames and timed motion holds. The water and mist are procedural. Whole-field evaporation and geometric fragments are artistic exaggeration. Visual references:

- Animation Platforms, a study of anime impact frames: https://gwern.net/doc/anime/2024-tai.pdf
- American Physical Society, *Anatomy of a Crown Splash*: https://assets.gfm.aps.org/64ff2e12199e4c1bbe72580c/poster/original/GFM_2023.pdf
- USGS, *Condensation and the Water Cycle*: https://www.usgs.gov/water-science-school/science/condensation-and-water-cycle
