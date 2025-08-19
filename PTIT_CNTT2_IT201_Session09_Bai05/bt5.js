"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class DataStore {
    data = [];
    add(item) {
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    removeIndex(index) {
        if (index >= 0 && index < this.data.length) {
            this.data.splice(index, 1);
        }
        else {
            console.log("Index ko hop le");
        }
    }
}
const data = new DataStore();
data.add(10);
data.add(20);
data.removeIndex(0);
console.log(data.getAll());
//# sourceMappingURL=bt5.js.map