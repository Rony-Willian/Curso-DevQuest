function arrays<T>(itens: T[]): void {
    itens.forEach(item => console.log(item));
}

arrays<number>([1, 2, 3]);
arrays<string>(['a', 'b', 'c']);