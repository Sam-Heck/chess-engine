import * as U from '@/util'
import * as C from '@/constant'
// chess board will be represented by a flat typed array initially and later converted to a bitboard to utilize bitwise operations. index mapping to chess square will start at index 0 -> a1, and proceed left to right and bottom to top with the final index position 63 -> h8. At each location in the array a signed int will be assigned representing the piece on the square or 0 for empty. 

const board = new Int8Array(64);
console.log("Board initialized:", board);

U.loadFenPosition(board, C.STARTING_POSITION_FEN)
console.log("Board setup:", board)
