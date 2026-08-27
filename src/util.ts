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
    if (index < 0 || index > 63) throw new Error('index out of range');
    const rank: rank = String(Math.floor(index / 8) + 1) as rank;
    const fileOffset = index % 8;
    // get a's ASCII code and add file offset to it, then convert back to letter for file.
    const fileCode = 'a'.charCodeAt(0) + fileOffset;
    const file: file = String.fromCharCode(fileCode) as file;
    return `${file}${rank}`
}

const isValidFenDigit = (char: string) => char >= '1' && char <= '8';
const isValidFenPiece = (char: string) => {
    switch(char) {
        case 'p': case 'P': case 'R': case 'r': case 'N': case 'n': case 'B': case 'b': case 'Q': case 'q': case 'K': case 'k':
            return true;
        default: 
            return false;
    }
}
function fileIndexToAlgebraic(index: number): file {
    const aCode = 'a'.charCodeAt(0);
    const fileCode = aCode + index
    return String.fromCharCode(fileCode) as file;
}

function writeToBoard(board: Int8Array, square: square, value: C.Piece): void {
    board[squareToIndex(square)] = value;
}

//  rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR
export function loadFenPosition(board: Int8Array, fen: string): void {
    // break fen position by spaces
    // break first string in previous array by forward slash -> an array of 8 strings each pertaining to a rank descending from 8 to 1.
    const [position, turn, castling, enPassant, halfMove, fullMove] = fen.trim().split(' ');
    if (!position || !turn || !castling || !enPassant || !halfMove || !fullMove) {
        throw new Error('Invalid FEN string: must contain all 6 fields.');
    }
    
    const positionRanks = position.split('/');
    if (positionRanks.length !== 8) {
        throw new Error('Invalid FEN: must contain 8 ranks.');
    }

    function setSquare(board: Int8Array, fileIndex: number, rankLiteral: rank, value: C.Piece): void {
        const square: square = `${fileIndexToAlgebraic(fileIndex)}${rankLiteral}`
        writeToBoard(board, square, value)
    }

    let currRank = 8;
    for (const rank of positionRanks) {
        let currFileIndex = 0;
        const currRankLiteral = currRank.toString() as rank;
        for (const char of rank) {
            // could encounter a piece letter or a number
            if (isValidFenDigit(char)) {
                const numEmptySpaces = parseInt(char);
                // loop for the number of times the digit is equal to
                for (let i = numEmptySpaces; i > 0; i--) {
                    // assign current square on board to empty
                    //increment currFileIndex by 1
                    setSquare(board, currFileIndex, currRankLiteral, C.EMPTY);
                    currFileIndex++;
                }
                
            } else if (isValidFenPiece(char)) {
                // assign current square on board to piece
                switch(char) {
                    case 'p': 
                        setSquare(board, currFileIndex, currRankLiteral, C.BLACK_PAWN);
                        break;
                    case 'P': 
                        setSquare(board, currFileIndex, currRankLiteral, C.WHITE_PAWN);
                        break;
                    case 'r': 
                        setSquare(board, currFileIndex, currRankLiteral, C.BLACK_ROOK);
                        break;
                    case 'R': 
                        setSquare(board, currFileIndex, currRankLiteral, C.WHITE_ROOK);
                        break;
                    case 'n': 
                        setSquare(board, currFileIndex, currRankLiteral, C.BLACK_KNIGHT);
                        break;
                    case 'N': 
                        setSquare(board, currFileIndex, currRankLiteral, C.WHITE_KNIGHT);
                        break;
                    case 'b': 
                        setSquare(board, currFileIndex, currRankLiteral, C.BLACK_BISHOP);
                        break;
                    case 'B': 
                        setSquare(board, currFileIndex, currRankLiteral, C.WHITE_BISHOP);
                        break;
                    case 'q': 
                        setSquare(board, currFileIndex, currRankLiteral, C.BLACK_QUEEN);
                        break;
                    case 'Q': 
                        setSquare(board, currFileIndex, currRankLiteral, C.WHITE_QUEEN);
                        break;
                    case 'k': 
                        setSquare(board, currFileIndex, currRankLiteral, C.BLACK_KING);
                        break;
                    case 'K': 
                        setSquare(board, currFileIndex, currRankLiteral, C.WHITE_KING);
                        break;
                        
                }
                currFileIndex++;
            } else {
                throw new Error('Invalid FEN: invalid board position characters found')
            }
        }
        currRank--;
    }
}