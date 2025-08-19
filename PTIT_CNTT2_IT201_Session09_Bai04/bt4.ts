function withDefault <T>(value?: T): T {
    if (value === undefined) {
        return "default" as unknown as T;
    }
    return value;
}

console.log(withDefault());
