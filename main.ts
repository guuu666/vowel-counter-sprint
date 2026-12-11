// Vowel Counter Sprint in Node 22 (make.fun).
// Reads a text stream from stdin (up to 64 MiB) and writes exactly two
// lines: the total number of ASCII vowels (a, e, i, o, u in either case)
// in the text, and the number of lines that contain no vowel.
// Lines end at LF; a trailing LF closes the last line without starting a
// new empty one; empty input gives "0" then "0".
// Scans raw bytes with a 256-entry lookup table; no per-character strings.
const IS_VOWEL = new Uint8Array(256);
for (const c of [97, 101, 105, 111, 117, 65, 69, 73, 79, 85]) IS_VOWEL[c] = 1;

let vowels = 0;
let vowelFreeLines = 0;
let lineVowels = 0; // vowels in the line currently being read
let sawAny = false;
let endsWithLF = false;

process.stdin.on("data", (chunk: Buffer) => {
  sawAny = true;
  for (let i = 0; i < chunk.length; i++) {
    const c = chunk[i];
    const v = IS_VOWEL[c];
    vowels += v;
    lineVowels += v;
    if (c === 10) {
      if (lineVowels === 0) vowelFreeLines++;
      lineVowels = 0;
      endsWithLF = true;
    } else {
      endsWithLF = false;
    }
  }
});

process.stdin.on("end", () => {
  // A final line with no trailing LF still counts (unless input is empty).
  if (sawAny && !endsWithLF && lineVowels === 0) vowelFreeLines++;
  process.stdout.write(vowels + "\n" + vowelFreeLines + "\n");
});
