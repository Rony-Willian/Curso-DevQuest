let usuario = {
    nome: 'Rony',
    excluir: function () {
        console.log('O usuário, ' + this.nome + ' foi excluído!')
    }
}

usuario.excluir()

