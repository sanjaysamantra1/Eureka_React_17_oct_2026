import { describe, expect, it } from "vitest";
import { add, isEven, sumOfDigits } from "../../src/utils/math_util";

describe('Testing Math Util File', () => { // Test Suite = Group of tests
    it('Testing add function', () => {  // 1 test case
        expect(add(10, 20)).toBe(30);
        expect(add(10, -20)).toBe(-10);
        expect(add(-10, -20)).toBe(-30);
    })

    it('Testing isEven function', () => {  // 1 test case
        expect(isEven(2)).toBe('even');
        expect(isEven(3)).toBe('odd');
    })

    it('Testing sumOfDigits function', () => {  // 1 test case
        expect(sumOfDigits(125)).toBe(8);
    })
}) 