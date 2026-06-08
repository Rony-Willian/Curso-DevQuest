enum StatusPedido {
    Pendente = "Pendente",
    Pago = "Pago",
    Enviado = "Enviado",
}

const statusAtual: StatusPedido = StatusPedido.Pendente;
console.log(`O status do pedido é: ${statusAtual}`);

