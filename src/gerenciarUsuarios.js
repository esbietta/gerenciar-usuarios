const usuarios = ['matheus', 'marcos', 'lucas', 'jõao'];

function retornarUsuario() {
   return usuarios;
} 

function adicionarNuevoUsuario(nome) {
    usuarios.push(nome);
}

module.exports = {
    retornarUsuario,
    adicionarNuevoUsuario

}