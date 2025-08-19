"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function updateUser(user, updates) {
    return { ...user, ...updates };
}
const user1 = { id: 1, name: "Alice", email: "123@gmail.com", age: 20 };
const update1 = updateUser(user1, { name: "Tom" });
console.log(user1);
console.log(update1);
//# sourceMappingURL=bt7.js.map