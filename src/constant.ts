export const EMPTY = 0;
export const WHITE_PAWN = 1;
export const WHITE_KNIGHT = 2;
export const WHITE_BISHOP = 3;
export const WHITE_ROOK = 4;
export const WHITE_QUEEN = 5;
export const WHITE_KING = 6;
export const BLACK_PAWN = -1;
export const BLACK_KNIGHT = -2;
export const BLACK_BISHOP = -3;
export const BLACK_ROOK = -4;
export const BLACK_QUEEN = -5;
export const BLACK_KING = -6;

export type Piece = typeof EMPTY | typeof WHITE_PAWN | typeof WHITE_KNIGHT | typeof WHITE_BISHOP | typeof WHITE_ROOK | typeof WHITE_QUEEN | typeof WHITE_KING | typeof BLACK_PAWN | typeof BLACK_KNIGHT | typeof BLACK_BISHOP | typeof BLACK_ROOK | typeof BLACK_QUEEN | typeof BLACK_KING;

export const STARTING_POSITION_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ kq - 0 1"