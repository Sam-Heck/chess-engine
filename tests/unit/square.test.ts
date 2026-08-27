import { squareToIndex, indexToSquare } from '@/util'

describe('Square Coordinate Conversion', () => {

    describe('squareToIndex()', () => {
        it('converts corner squares', () => {
            expect(squareToIndex('a1')).toBe(0);
            expect(squareToIndex('h1')).toBe(7);
            expect(squareToIndex('a8')).toBe(56);
            expect(squareToIndex('h8')).toBe(63);
        });

        it('converts center board squares', () => {
            expect(squareToIndex('e4')).toBe(28);
            expect(squareToIndex('d5')).toBe(35);
        });
    });

    describe('indexToSquare()', () => {
        it('converts indicies 0 to 63 to standard algebraic notation', () => {
            expect(indexToSquare(0)).toBe('a1');
            expect(indexToSquare(63)).toBe('h8');
            expect(indexToSquare(41)).toBe('b6');
            expect(indexToSquare(7)).toBe('h1');
        });

        it('throws error on indices less than 0 or greater than 63', () => {
            expect(() => indexToSquare(-1)).toThrow();
            expect(() => indexToSquare(64)).toThrow();
        })
    });

    describe('Round-trip consistency', () => {
        it('preserves all 64 board squares in bidirectional conversion', () => {
            for (let i = 0; i < 64; i++) {
                const sq = indexToSquare(i);
                expect(squareToIndex(sq)).toBe(i);
            }
        })
    })
})