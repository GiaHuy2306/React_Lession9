"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function createObject(keys, values) {
    const result = {};
    keys.forEach((key, index) => {
        if (index < values.length) {
            result[key] = values[index];
        }
        else {
            throw new Error("Thieu gia tri cho key");
        }
    });
    return result;
}
const obj1 = createObject(["id", "name", "email"], [1, "Alice", "alice@example.com"]);
console.log(obj1);
const obj2 = createObject(["x", "y"], [10, 20]);
console.log(obj2);
const obj3 = createObject(["apple", "banana"], [true, false]);
console.log(obj3);
//# sourceMappingURL=bt8.js.map