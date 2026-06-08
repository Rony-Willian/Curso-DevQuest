interface User {
  id: number;
  name: string;
  email: string
}

const usuario: User = {
    id: 12345,
    name: "Rony",
    email: "rony@example.com"
}

console.log(`O id é : ${usuario.id}`)
console.log(`O nome é : ${usuario.name}`)
console.log(`O email é : ${usuario.email}`)