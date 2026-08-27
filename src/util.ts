import * as C from "./constant"

type boardIndex = []
type file = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h'
type rank = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8'
type square = `${file}${rank}`

function squareToIndex(square: square): number {
    const fileChar = square[0]!;
    const rankChar = square[1]!;

    const fileOffset = fileChar.charCodeAt(0) - 'a'.charCodeAt(0);
    const rankOffset = parseInt(rankChar) - 1; // ranks are 1-indexed in notation, convert to 0-indexed offset
    return (fileOffset * 8 ) + rankOffset;
}

function indexToSquare(index: number): square {
    // to complete...
    return 'a1'
}

function loadFenPosition(board: Int8Array, fen: string): void {
    // loop through FEN notation and assign each position to the board
}