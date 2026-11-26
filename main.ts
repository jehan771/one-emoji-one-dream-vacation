import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Emoji, One Dream Vacation — u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
// The entry is exactly one emoji: Mount Fuji (U+1F5FB), a single code point,
// no variation selector, no ZWJ, no text, no whitespace. One particular dream
// (Japan, Fuji at dawn) instead of a generic beach: vivid as a postcard at a
// glance, specific and personal, and readable instantly on any screen.
const EMOJI = "\u{1F5FB}";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Read back and verify: the file must be byte-identical to the single emoji.
// If encoding drifted (extra bytes, a BOM, a newline), fail loudly instead
// of submitting a gate-invalid entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EMOJI) {
  throw new Error(`entry.txt mismatch: got ${JSON.stringify(written)}`);
}
if ([...written].length !== 1) {
  throw new Error(`entry.txt must hold exactly one emoji, got ${[...written].length} code points`);
}
