type Customer = {
    name: string;
    age: number;
}

function showCustomerinfo(customer: Customer) {
    console.log(`O nome do cliente é: ${customer.name}`)
    console.log(`A idade do cliente é: ${customer.age}`)
}

