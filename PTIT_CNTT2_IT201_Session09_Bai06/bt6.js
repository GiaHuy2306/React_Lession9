"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function firstMatch(arr, predicate) {
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}
const numbers = [1, 2, 3, 4, 5];
const firstEven = firstMatch(numbers, n => n % 2 === 0);
console.log(firstEven);
const words = ["banana", "house", "car"];
const firstStartWithB = firstMatch(words, word => word.length > 5);
console.log(firstStartWithB);
//# sourceMappingURL=bt6.js.map