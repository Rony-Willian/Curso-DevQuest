function imprimirCoodenadas(pt: { x: number; y: number }) {
    console.log("The coordinate's x value is " + pt.x);
    console.log("The coordinate's y value is " + pt.y);
}

imprimirCoodenadas({ x: 3, y: 7 });

let obj: { x: number; y: number } = { x: 3, y: 7 };