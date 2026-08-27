# Dev Log

## 2026-08-27:

### Completed
- implement `indexToSquare` and `squareToIndex` with unit tests for board-index to algebraic coordinate conversion.
- implemented core `loadFenPosition` parser for `Int8Array` board representation.

### In Progress / To do: 
- unit test FEN position loader
- implement board printout function for dev viewing of current board state

### Notes / Decisions:
- Used numeric enums for piece representation on 'Int8Array' rather than strings for faster lookup during movegen.


[Back to README](../README.md)