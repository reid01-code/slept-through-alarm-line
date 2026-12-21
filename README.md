# slept-through-alarm-line

A tiny deterministic TypeScript program that prints one excuse for sleeping through an alarm — it was not ignored, just promoted to background music for a full concert. It asserts the line's shape first (length, single line, printable ASCII, one sentence, topic words, beat ordering and punctuation), then writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads the file back to verify a byte-identical round-trip, and prints the same payload to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
