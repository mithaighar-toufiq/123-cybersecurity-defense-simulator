# #123 Cybersecurity Defense Simulator (Intermediate)

A labelled **simulation game**: spend budget on five defenses, then survive
10 escalating waves of simulated attacks (brute force, malware, phishing,
exploits, ransomware).

## Features
- 5 defenses, each countering one attack type, 5 upgrade levels each
- Budget economy: earn per block and per wave survived
- Network health bar, score, blocked/breach counters, event log
- Difficulty levels, pause/resume, reset, best score in localStorage
- Win at wave 10, lose when health hits zero

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo, `localStorage` only.

## Honest limits
- **Educational simulation only.** Attacks/defenses are fictional numbers;
  there are no real hacking tools, no scanning, and no network activity.
- Block chances and damage are game balancing, not real-world security data.

Built by MITHAIGHAR TOUFIQ
