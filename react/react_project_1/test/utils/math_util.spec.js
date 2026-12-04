import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { add, isEven, sumOfDigits } from "../../src/utils/math_util";

describe('Testing Math Util File', () => { // Test Suite = Group of tests
    beforeAll(() => {
        console.log('Before All...')
    })
    beforeEach(() => {
        console.log('Before Each...')
    })
    afterEach(() => {
        console.log('After Each...')
    })
    afterAll(() => {
        console.log('After All...')
    })

    it('Testing add function', () => {  // 1 test case
        console.log('It-1')
        expect(add(10, 20)).toBe(30);
        expect(add(10, -20)).toBe(-10);
        expect(add(-10, -20)).toBe(-30);
    })

    it('Testing isEven function', () => {  // 1 test case
        console.log('It-2')
        expect(isEven(2)).toBe('even');
        expect(isEven(3)).toBe('odd');
    })

    it('Testing sumOfDigits function', () => {  // 1 test case
        console.log('It-3')
        expect(sumOfDigits(125)).toBe(8);
    })
}) 