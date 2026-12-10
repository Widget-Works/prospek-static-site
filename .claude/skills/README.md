# Vendored design skills

Third-party design skills, pinned copies, used by agents working on this site (Claude Code loads `.claude/skills/` from the repo root). Requested by Wahyu, 10 Dec 2026, for the landing modernisation.

| Skill | Source | Pinned commit | License | What was copied |
|---|---|---|---|---|
| hallmark | https://github.com/Nutlope/hallmark `skills/hallmark/` | 04977e1 (2026-11-11) | MIT | whole skill folder |
| impeccable | https://github.com/pbakaus/impeccable `.claude/skills/impeccable/` | 87f9c9a (2026-12-09) | Apache 2.0 (LICENSE, NOTICE.md kept) | SKILL.md and reference/ only |

Rules for agents:
- Impeccable's `scripts/` launcher is left out on purpose: it downloads a prebuilt binary on first run. Use the skill's own "Launcher unavailable" fallback (read PRODUCT.md / DESIGN.md and the reference files directly).
- Hallmark's image generation (`scripts/imagegen.mjs`) needs a paid Together AI key. Do not set one without Wahyu's yes; use the placeholder or real product screenshots instead.
- Hallmark's `capture.mjs` needs puppeteer; install it only in a throwaway environment, never as a site dependency.
- Update by re-copying from a newer upstream commit in a PR and changing the pin above.
- This folder starts with a dot, so GitHub Pages (Jekyll) does not publish it.
