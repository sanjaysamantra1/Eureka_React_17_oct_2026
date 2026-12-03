export function add(a, b) {
    return a + b;
}

export function isEven(num) {
    return num % 2 == 0 ? 'even' : 'odd';
}

export function sumOfDigits(num) {
    let sum = 0;
    while (num != 0) {
        let rem = num % 10;
        sum = sum + rem;
        num = Math.floor(num / 10);
    }
    return sum;
}