type Customer = {
   firstName: string,
   lastName?: string, // o sinal de interrogação indica que essa propriedade é opcional
   age: number
}

const newCustomer: Customer = {
   firstName: 'João',
   age: 34
}

console.log(newCustomer)

function printName(firstName: string, lastName?: string) {
   console.log(`O primeiro nome é : ${firstName}`)
   console.log(`O ultimo nome é : ${lastName}"`)
}

// agora eu posso chamar a função passando só um argumento pq o outro é opcional
printName("Ricardo");

// mas se eu quiser passar os dois eu posso também
printName("Ricardo", "Silva");



