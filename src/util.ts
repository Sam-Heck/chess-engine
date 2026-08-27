import * as C from "./constant"

type file = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h'
type rank = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8'
type square = `${file}${rank}`

export function squareToIndex(square: square): number {
    const fileChar = square[0]!;
    const rankChar = square[1]!;

    const fileOffset = fileChar.charCodeAt(0) - 'a'.charCodeAt(0);
    const rankOffset = parseInt(rankChar) - 1; // ranks are 1-indexed in notation, convert to 0-indexed offset
    return (rankOffset * 8 ) + fileOffset;
}

export function indexToSquare(index: number):square {
    // get a's ASCII code and add file offset to it, then convert back to letter for file.
    // rank offset get remainder and add 1 to convert from 0-indexed to 1-indexed offset.
    if (index < 0 || index > 63) throw new Error('index out of range');
    const rank: rank = String(Math.floor(index / 8) + 1) as rank;
    const fileOffset = index % 8;
    const fileCode = 'a'.charCodeAt(0) + fileOffset;
    const file: file = String.fromCharCode(fileCode) as file;
    return `${file}${rank}`
}

export function loadFenPosition(board: Int8Array, fen: string): void {
    // loop through FEN notation and assign each position to the board
}