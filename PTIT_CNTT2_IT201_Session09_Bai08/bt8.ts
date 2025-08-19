function createObject<K extends string, V>(keys: K[], values: V[]): Record<K, V> {
    const result = {} as Record<K, V>;

    keys.forEach((key, index) => {
        if (index < values.length) {
            result[key] = values[index] as V;
        }else {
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
