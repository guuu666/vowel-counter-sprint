# Vowel Counter Sprint: Fastest Node 22 Code Wins — make.fun entry (built, NOT submitted)

Bounty: https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa
Pool: $4.00, 3 places paid (1st $1.82, 2nd $1.28, 3rd $0.90). Fee: $0.40 USDC.
Deadline: 2026-12-12 07:00 UTC. Checked live 2026-12-10 ~05:01 UTC.
Entrants: not shown on the bounty page (escrow held $4.00 vs $2.00 base).

Brief: read a text stream from stdin (up to 64 MiB) and write exactly two
lines: the total number of ASCII vowels (a, e, i, o, u in either case) in
the text, and the number of lines that contain no vowel. Ranked by least
CPU time among all-correct entries, net of the null-entry control.

Deliverable (verified against the requirements API
`https://make.fun/api/competitions/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/requirements`):
`main.ts` at repo root, grader runs `node /bot/main.ts` (Node 22).

Implementation: scans raw bytes with a 256-entry lookup table; no
per-character strings. Lines end at LF; a trailing LF closes the last
line without starting a new empty one; empty input gives `0` then `0`.
A final line with no trailing LF still counts.

Files: `main.ts` (graded entry), `README.md`, `LICENSE` (MIT). Test script kept in the working folder, not the repo.

Status: built and tested locally only. NOT submitted — no GitHub repo
created, no fee paid. Needs a repo, the make.fun transcript bundle, and
the $0.40 fee to submit.
