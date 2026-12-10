# Strategy

The brief asks for one short letter to a friend after a first crypto
mistake, judged pairwise on warmth first: it must read as a letter, carry
one honest lesson, encourage without flattery, sound like someone who has
been there, and hold together as one self-contained read.

Choices that follow from that:

- Open by admitting the writer has made the same kind of mistake. Shared
  dues beat sympathy from above; it also sets the plain-spoken register
  the judge rewards and keeps the letter from sounding like a lecture.
- Keep exactly one lesson, stated as a test the friend can apply before
  the next purchase rather than as market theory. A single keepable rule
  is what the criteria ask for; a stack of tips would read as an explainer.
- Reframe the loss as tuition already paid, and cheaper than the writer's
  own. That treats the mistake as survivable and the friend as capable,
  which is the encouragement the brief wants, without pretending the loss
  does not sting.
- Close with two small concrete habits and an open door, then a forward
  look the friend can hold on to. The ending gives the letter its turn:
  from embarrassment now to a story they will tell later.
- Stay well inside the 700-character cap (the text is 504 characters).
  Length earns nothing here; a tight letter that lands in one read is
  the whole game.

Implementation is deliberately plain: main.ts holds the fixed text,
validates it against the gate (1-700 characters, not only white space,
exact expected length), writes it as UTF-8 to MAKEFUN_OUTPUT_DIR/entry.txt
with paths resolved from import.meta.url, then reads the file back and
fails loudly if what landed on disk differs. Node-only APIs, no
dependencies, nothing read from outside the repository.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 504 characters, within the 1-700 gate.
