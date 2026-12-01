# FaceXPresser Game Lab

Three simple games (racing, shooting, platform) with **21 different one- and two-switch control methods**, for trying out which kind of access works best for a player who uses 1 or 2 switches.

It is a single web page with no installs and no internet needed once you have the file.

## Play it

**Quickest way:** download `index.html` and double-click it (Chrome or Edge work best).

**From GitHub Pages:** in the repository go to *Settings → Pages*, choose *Deploy from a branch*, pick `main` and `/ (root)`, and save. After a minute the game is at `https://<your-username>.github.io/<repository-name>/` and works on any computer with a browser.

## Controls

| Key | Meaning |
|---|---|
| **Space** | Switch 1 |
| **Enter** | Switch 2 |
| Esc | Stop / back to menu |
| P | Pause |
| F | Full screen |

In the 1-switch games either key works, so it does not matter which one a switch interface sends.

Set the player's switch interface to send **Space** and **Enter** (keyboard mode). Interfaces that send mouse clicks can be used by turning on *Mouse buttons as switches* (left click = Switch 1, right click = Switch 2).

In the menu, Space moves the highlight and Enter chooses. Turn on *Auto-scan menu* and the highlight moves by itself so either switch chooses.

## The games and methods

**Racing** (driver's-eye 3D view): alternating hold, lane hop, lane scanning, and two 2-switch layouts.

**Shooting:** auto-aim, column scanning, hold to move with auto-fire, and two 2-switch layouts.

**Platform:** prompted jump (the game waits), tap to jump, hold for a higher jump, tap jump / hold duck, jump + duck, jump + shoot.

Every game starts with a short explanation of the method and what it checks (timing, scanning, holding, cause and effect).

## Settings

- **Per-game ⚙ Settings panel** (above each game's column): difficulty preset (Very easy / Easy / Normal / Hard / Custom, default Easy), speed, and game-specific options. Racing: steering sensitivity, road width, bends, obstacle spacing, auto-centring help. Shooting: alien speed/count/size, fire interval. Platform: running speed, block size, jump height and hang time, forgiving hitbox, jump assist (auto-times the jump), timing cue. Saved in the browser.
- **Long press (ms):** how long counts as a "hold" in the tap/hold methods (a beep marks the moment).
- **Accept delay (ms):** a press must last this long to count, which filters accidental bumps.
- **Ignore after release (ms):** blocks double presses from tremor.
- **Session length**, **sound**, **spoken scanning**.

Settings and the session log are saved in the browser on that computer. Use *Copy log* to paste results into a spreadsheet.

## Files

- `index.html` is the whole game (HTML, CSS and JavaScript in one file).

## Camera switches (eyes / face)

Open **📷 Camera switches** in the menu, press *Start camera*, then choose what activates Switch 1 and Switch 2 (wink, look left/right/up/down, left eye looks left, open mouth, eyebrows, smile…). Use *Calibrate left/right* first (checks which eye the camera calls "left"), then *Calibrate Switch n* (relax, then do the expression) to set the threshold. "Hold this long" filters natural blinks. Camera switches go through the same accept-delay / ignore-after-release filters as the keyboard.

- Runs fully in the browser with MediaPipe Face Landmarker; no video is sent anywhere.
- Needs https (GitHub Pages works) or http://localhost, and internet the first time to fetch the model.
- Offline use: put `vision_bundle.mjs`, the `wasm/` folder (from the `@mediapipe/tasks-vision` npm package) and `face_landmarker.task` in a `mediapipe/` folder next to `index.html`; it uses those first.

## Two modes: Setup (tutor/carer) and Player

- **Setup** (opens first, and via the ⚙ button or Esc in player mode): tabs for **Switches** (1 or 2 switches, scan speed, switch test lamps, timing), **Eyes / camera**, **Session** (starting game and controls, per-game difficulty, session length, lock the player to a single PLAY button, ready check), **Try & assess** (all 21 control methods) and **Log**.
- **Player mode** (“Start player mode”): big, scanned screens with at most three choices: ▶ PLAY (the last game, first in the scan) plus the other two games as one-press tiles. Controls for each game are chosen in Setup → Session. 1 switch = automatic scanning, a press chooses; 2 switches = Switch 1 moves, Switch 2 chooses (or automatic). After a game it returns to the PLAY screen by itself. The app remembers the mode and reopens in player mode.

## Quick controls on the game screen

A faint tab on the right edge of the game screen (or press **M**) slides out a compact touch-friendly panel for the tutor: Pause / Resume, Stop, Setup, Sound on/off, difficulty presets, and the key sliders for that game (speed, assists, spacing…). Changes apply immediately and are saved; it closes by itself after 12 seconds.

## Audio, camera auto-start and choosing a game

- **Sound and voice** (Setup → Switches): master volume, background music per game (racing / shooting / platform, with its own volume), choice of speech voice and speed, and a test button. Scanning uses a different pleasant note for each position, so choices can be learned by ear; the choices, the game name and the final score are also spoken.
- **Camera auto-start:** if a camera gesture is set, the camera starts by itself when the page opens and when player mode starts (tick/untick “Start the camera automatically” on the Eyes / camera tab). The browser asks for camera permission the first time; a small 📷 status is shown top-right in player mode. Browsers keep sound off until the page has had one click or key press; a small hint appears if that is the case.
- **Choosing a game in player mode:** PLAY (same game again) is first, followed by Racing / Shooting / Platform tiles. A tile opens “Which … game?” with that game’s control methods (3 per page, More ▶, Back). Turn this off in Setup → Session to start the default controls directly.

## Discreet switch monitor (for the assistant)

When a camera gesture is set, two thin level bars sit on the left edge of the player screen and the games (faint, no sound, no flashing). Tap them to open a small touch panel for each switch: a live level meter with a red **threshold line** (drag it, or use ◀ More sensitive / Less sensitive ▶), a white tick showing the recent peak, and ◀ Quicker / Slower ▶ for how long the expression must be held. A yellow light shows when a switch is active (camera or keyboard/switch). Changes apply instantly, are saved, and stay in sync with the Eyes / camera tab. It closes itself after 10 seconds, and can be turned off with “Show the discreet switch monitor” on the Eyes / camera tab.

## Swap switches and head steering

- **Swap switches:** during play press **M** and tap **⇄ Swap switches** (Space becomes Switch 2 and Enter Switch 1, camera gestures included). It is also a checkbox on the Switches tab and is saved.
- **Head steering (Racing):** pick **Head steering (camera)** as the racing method. The car steers smoothly from your head: *tilt* (ear to shoulder), *turn* or *lean*. The switches are ignored in that game. Tune on the Eyes / camera tab (Steer by, Reach, Centre dead zone, Set centre), or live in the M drawer (reach, set centre now, change movement type). The camera starts by itself for this game.

## Head steering for Shooting, calibration, progression, picture cues

- **Shooting → Head steering (camera):** the ship follows your head left/right and fires by itself.
- **Head calibration for the assistant:** whenever a head-steering game is selected, the left-edge monitor shows a head gauge. Tap it to open **Calibrate centre** (hold still 1.5 s), **Calibrate reach** (move left and right for 5 s; the reach is set automatically), **More / Less sensitive** and **Move by**. The same buttons are on the Eyes / camera tab.
- **Gets harder as you play:** Session tab (and the M drawer) → Off / Gentle (a bit faster every 40 s) / Steady (every 25 s). It also adds more obstacles / aliens, waits while the player is struggling (no level-up within 8 s of a miss), stops after 6 levels, and restarts from level 1 each game. The level shows at the top of the game screen.
- **Picture cues:** the player's "Which game?" cells now show a picture of how it is controlled (switch, hold, two switches, scanning lights, head) and what happens (car, ship, runner), colour-coded by game, with little reading needed.

## Simplified list, calibrate button

Removed: Alternating hold (racing), Hold to move + auto-fire (shooting), Tap jump / hold duck (platform). In every head-steering game a big **⌖ Calibrate head** button sits bottom-left on the player menu and game screens: one tap, the player holds still for 1.5 s, and the centre is set.

## Best scores, cleaner start, bigger monitors

- In games started from the player menu the instruction box is gone: just a big countdown (use Setup > Try & assess to see the explanation box).
- The edge monitor bars are larger, brighter and on a dark backing.
- **Best scores** are kept per method (seeded from the existing log, and kept even if the log is cleared). Shown in the game header (🏆), on the results screen ("New best score!"), on the player's choice cells and on the Log tab.

In games started from the player menu the bottom switch bar is removed and the picture uses the full screen (Setup / Try & assess keeps the bar for the assistant).

The "Calibrate head" button (and head gauge) only appear while a head-steering game is running.

## Putting it on GitHub Pages

1. On github.com: **+ → New repository**, name it e.g. `switch-games-lab`, Public, Create.
2. **Add file → Upload files**, drag in `index.html` and `README.md` from the zip, **Commit changes**.
3. **Settings → Pages → Branch: main, folder / (root) → Save**. After about a minute it is live at `https://<your-username>.github.io/switch-games-lab/` (https, so the camera works on any computer).

## Graphics pass

Shaded, more 3D look in all three games: lit/shaded trees and hills, solid cones with stripes and shadows, spinning coins with an edge, bevelled crates, glossy hood and lit steering wheel (racing); shaded aliens with highlights, metallic ship with engine glow, banded planet with shadow side (shooting); two-tone mountains, haze, shaded runner (platform).

## Explore & Shoot (first-person game)
A Wolfenstein-style 3D game: you walk around a small maze of rooms and tag friendly robots with star blasts, collecting stars. Walking is automatic; walls never trap you (sliding collision, wall-avoid steering, stuck detector that turns toward open space).
Modes: Walk & shoot (auto) – 1 switch; Hold to turn, auto-fire – 1 switch; Turn left/right, auto-fire – 2 switches; Turn + fire – 2 switches; Head steering – camera.
Settings per game: walking/turning speed, robots at once, robot speed, hits to tag, auto-fire interval, aim help.

## Skills
- **Skill trainers** (new game, 1–2 minute exercises that adapt themselves): Hold the balloon (hold & release, works with a face expression), Beat the drum (timing), Head target (head range and steadiness).
- **After every game** the results screen shows which skills were practised, the success %, the longest hold and the head range (it notes when one side is weaker).
- **Setup → Skills & log**: 7 skills (cause & effect, timing, hold & release, scanning, two switches, head control, face expression switch) with a level from Starting to Confident. A good session = at least 30 s, 5+ successes and 70%+ success; every 3 good sessions move a skill up one level. Buttons start the games that practise each skill.
- **6 more trainers**: Fireworks (cause & effect), Traffic light (wait, then react), Find the match (scanning), Archery (let go on target – works with a face expression), Left or right (two switches), Follow the bee (smooth head tracking). Each adapts itself and has settings under Setup → Session → Skill trainers.

## Kitchen (cooking skill games)
Bake a cake (cause & effect), Flip the pancake (timing), Pour the milk (hold & release, works with a face expression), Pizza toppings (scanning in order), Sort the shopping (two switches: fruit / vegetables), Stir the bowl (head left–right). Each adapts itself, counts towards the Skills page, and has settings under Setup → Session → Kitchen.

## Player mode tidy-up, star levels, head lane hop
- Player home now has 3 big choices: PLAY (last game), Games (Racing, Shooting, Platform, Explore & Shoot) and Practice (Skill trainers, Kitchen).
- Difficulty is shown as stars: ⭐ easy, ⭐⭐ medium, ⭐⭐⭐ hard ("Very easy" stays in Setup). Optional: let the player choose the stars before each game (Setup → Session).
- In player mode the top bar shows only the game, the stars, score and time; the results screen shows just the score, best score and stars.
- Racing → Head lane hop: turn the head left/right to jump one lane; come back to the middle between jumps. "How far to turn the head" is in Racing settings.

## Switch-only player mode, skills report, head calibration from movement
- Player mode: only the switch (or camera switch) chooses. Touch/mouse clicks on the player's cards are ignored unless "Allow touch / mouse clicks" is ticked (Setup → Session). The ⚙ button always works.
- Setup → Skills & log → **📄 Skills report**: summary, level per skill, what was measured (success, reaction time, longest hold, head range left/right), trend, suggested next steps, notes and recent sessions. Print or save as PDF, or copy as text. Period: 7 / 30 / 90 days or all.
- **Calibrate from movement** (Setup → Camera, and the in-game "Calibrate head" button): 10 s – look straight, turn left, turn right. Sets the centre, a separate range for each side (so a weaker side still gives full steering) and a dead zone based on how steady the head is. The game pauses while it runs.

## Consistent player screens and pausing
- Every player screen uses the same grid: 4 card slots in a row, with a navigation row below (◀ Back always bottom-left, More ▶ always bottom-right). Choices keep the same size and position from screen to screen.
- Pause screen (Carry on · Start again · Change game · Finish), scanned like the other menus.
- The player opens it by holding the switch (default 4 s; Setup → Session; off in games where holding is the action). The supporter opens it with the ⏸ button (bottom left), P or Esc. A ring shows "Keep holding to pause" while the switch is held.

## 1970s car and visibility pass
- Racing: 1970s-style cockpit – orange bonnet with black racing stripes and chrome scoop, wood dashboard with chrome MPH/RPM dials, wood-rim steering wheel with chrome spokes, chrome mirror.
- Easier to collect coins: much wider catch area (whole lane in lane modes); cones are a little more forgiving.
- Bigger, bolder objects for low vision: cones ×1.3 and coins ×1.6 with dark outlines, platform runner 1.55× bigger with an outline, crates outlined and bigger on easy levels, larger PRESS NOW! label, larger +10 / Crash! pop-ups, wider star pick-up in Explore & Shoot.

## Keyboard control, keys 1/2 as switches, Head games
- Keys **1** and **2** (and numpad 1/2) work as Switch 1 and Switch 2, as well as Space/Enter.
- Player mode with a keyboard: ← → (or ↑ ↓) move the highlight, Space/Enter/1/2 choose, Backspace = Back, Home = home screen; P/Esc pause during a game. Typing in text boxes in Setup is not affected.
- New **Head games** set (Practice → Head games): Picture scroller (turn the head to scroll pictures left/right, keep still to choose), Catch the fruit (move a basket with the head), Sleepy cat (keep the head still), plus Head target and Follow the bee (moved here from Skill trainers).

## Simpler Setup, mouse clicks in player mode
- Mouse / touch clicks now choose in player mode again (on by default; untick in Games → Player menu options to use only the switch).
- Setup opens on a new **🏁 Start** page: one row each for Switches (1 or 2, live test circles), Camera & head (start camera, calibrate head), How hard (all games at once), Session (length, gets harder) and Sound, with a ✓ / ! status per row and a big Start player mode button. "More ›" opens the detailed tab.
- Tabs renamed and tidied: Start · Switches · Camera · Games · Skills · Assess. Advanced settings are folded away (timing, sound and voice, camera options, head fine-tuning, player menu options).

## Hold-to-pause removed; Setup merged
- The player no longer pauses by holding the switch (it was confusing). The supporter pauses with the ⏸ button, P or Esc.
- Setup has 4 tabs: **Main** (everything for a normal session: switches 1/2 + test + swap + scan speed + speak choices; camera + head calibration + live head meter; difficulty for all games + which game PLAY starts with; session length + gets harder; sound on/off + volume + music), **More settings** (all detailed settings on one page, folded: switch timing, sound and voice, camera and face switches, head fine-tuning, controls and settings per game, player menu options), **Skills**, **Assess**.

## Session reports
- Every visit to player mode is a session. When you come back to Setup (⚙ or Esc) after at least one game, a **session report** is made automatically and opens: date, start–end time, games played with score and success, skills practised with what was measured, suggested next steps and a notes box. Print or save as PDF, or copy as text.
- All session reports are stored on this computer (browser storage, last 80) under **Reports & skills**, where you can open, add notes to, print or delete them. If the page is closed while in player mode, the report is made the next time Setup opens.
- The key-hint line under the title has been removed.
- Picture scroller is now easier: 6 pictures, one picture per head turn (come back to the middle between turns; keep the head turned to keep moving). Setting: "how far to turn the head for one step".
- Main page → How hard: "Let the player choose ⭐ / ⭐⭐ / ⭐⭐⭐ before each game" (off by default).
- Player mode uses the same FaceXPresser Game Lab logo and colours as Setup; the How hard? cards use the same neutral style as the other menus.
- Player mode: the bottom "Press to choose" bar is gone; the yellow highlight and the spoken label show the choice.
- New head game **Scroll and choose**: pictures scroll slowly following the head (small turn = slow), the switch chooses the picture in the yellow frame. Speed control ▲ ▼ on the right side of the screen (or ↑ ↓ keys) for the supporter; also in settings.
- "Centre head" button (in game and on the Main page) now only sets the centre (1.5 s, head straight). The full 10 s calibration stays in More settings → Camera.
- Main page: choose how the head is measured – Turn (look left/right), Tilt (ear to shoulder) or Lean.
- Scroll and choose: steadier – smoothed head signal, a stop zone in the middle (setting), gentle speed curve, and pictures settle into the frame when the head is in the middle. A gauge shows the head and the stop zone.
- "⌖ Centre head" button moved to the bottom right of the game screen.
- Switch monitor (left edge): tap the Switch 1 bar, the Switch 2 bar or the head gauge to open settings for just that one – Switch: camera threshold and hold time (if a face switch), accept delay, bounce filter, swap; Head: centre, turn/tilt/lean, sensitivity, still zone. Tap the same part again to close.
- Hold the balloon: calmer pace – the result (time held, target, next target) stays on screen for 2.5 s on ⭐ Easy (setting "time to show the result"), also after letting go too early; the target grows every 3 balloons instead of 2.

## ⚙ Game settings during play
- Every game has a small ⚙ button (bottom left). It pauses the game and opens a window with the 2–3 most useful settings for that game (big − / + buttons, changes take effect immediately), difficulty stars, +1 minute, sound, swap switches, and for head games Centre head and Turn/Tilt/Lean. Bottom row: Back to game · Start again · Change game · Finish. Keys: P, Esc or M also open/close it.
- Traffic light: new setting "waiting on red".
- The old pause menu, M drawer handle and ▲▼ speed buttons are replaced by this window.
- ⚙ window fits smaller screens: compact sizes, and the bottom row (Back to game · Start again · Change game · Finish) is always visible; only the middle scrolls if needed.

## Music games, new background music, head lane hop repeat
- **Music** (Practice → Music): Play a song (each press plays the next note of Twinkle Twinkle, Ode to Joy, Frère Jacques, Mary Had a Little Lamb on a xylophone – cause & effect), Keep the beat (press when the ball lands on the drum – timing, tempo adapts), Head piano (move the head across coloured keys, stay on the glowing key – head control). Settings in More settings → Music and in the ⚙ window.
- Each game set has its own background music style: Racing driving rock, Shooting space ambient, Platform bouncy chiptune, Explore mysterious, Skill trainers calm, Kitchen jaunty swing, Head games dreamy pads (Music games have no background music).
- Head lane hop: keep the head turned to keep moving to the next lane (after 1 s).
- The "player chooses the stars" option is off by default and only in More settings → Player menu options (removed from the Main page; reset to off once).

## New logo and a music track for every activity
- New logo: two switches (yellow and blue) with a winking face; "FaceXPresser" with a big yellow X and "GAME LAB". Used in Setup, the player home screen, the reports and the browser tab icon. PNG copies: FaceXPresser_logo_dark.png, FaceXPresser_logo_light.png, FaceXPresser_icon.png.
- Background music: 12 original tracks (Highway, Starfield, Bounce, Mystery, Garden, Kitchen swing, Dream, Funky, March, Lullaby, Island, Adventure), each with its own melody, key, speed, bass and drums. Every activity gets its own track – within a game set no two activities share one. Music games stay silent so the player's own notes are clear.

## Princess edition (index_girl.html)
Same app and logic, fairy-tale look: plum and pink colours, logo with a crown and "PRINCESS GAME LAB", Princess Drive (pink bonnet, hearts instead of coins, purple cones), Magic Bubbles, Fairy Jump (pink princess runner, gift boxes), Castle Explorer (pastel castle walls), Fairy Skills, Cupcake Kitchen, Magic Mirror (unicorn, crown, butterfly pictures), Princess Music, softer music, "Sparkly work!" celebrations and a sticker book – a new sticker after every game, shown on the home screen. It keeps its own settings, reports and stickers (separate from the standard version). Open it on GitHub Pages as …/index_girl.html.

### v45
- Live monitors: − lowers the level (line moves left), + raises it; 1–10 scale.

### v46
- Head level 1–10 now spans reach 10%–130% (finer, more sensitive low end).
- Smaller monitors pinned to the far left; bar is red below the threshold line, green above.
- Session report no longer opens automatically on leaving player mode; a small "Session report saved – Open" notice appears instead.

### v47
- Start countdown is now 5 seconds, with a simple "how to play" screen for every game and skill game (2–3 big lines with pictures, e.g. "You walk by yourself", "Turn your head to steer").
