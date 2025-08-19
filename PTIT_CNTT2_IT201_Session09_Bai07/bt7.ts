type User = {
    id: number;
    name: string;
    email: string;
    age?: number;
};

function updateUser(
    user: User,
    updates: Partial<Pick<User, "name" | "email" | "age">>): User {
        return {...user, ... updates};
}

const user1: User = {id: 1, name: "Alice", email: "123@gmail.com", age: 20};

const update1 = updateUser(user1, {name: "Tom"});

console.log(user1);
console.log(update1);
