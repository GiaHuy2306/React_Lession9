"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mergeObj(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const person = {
    name: "Alice"
};
const job = {
    role: "Developer"
};
console.log(mergeObj(person, job));
//# sourceMappingURL=bt3.js.map