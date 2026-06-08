function makeArray<T>(item: T): T[] {
    return [item];
}

const numbers = makeArray(5);
console.log(numbers);

const names = makeArray("Rony");
console.log(names);
