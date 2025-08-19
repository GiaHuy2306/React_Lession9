class DataStore <T> {
    private data: T[] = [];

    add(item: T): void {
        this.data.push(item);
    }

    getAll(): T[] {
        return this.data;
    }

    removeIndex(index: number): void {
        if (index >= 0 && index < this.data.length) {
            this.data.splice(index, 1);
        }else {
            console.log("Index ko hop le");
            
        }
    }
}

const data = new DataStore();

data.add(10);
data.add(20);
data.removeIndex(0);
console.log(data.getAll());

