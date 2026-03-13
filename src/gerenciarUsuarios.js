// const usuarios = ['matheus', 'marcos', 'lucas', 'jõao'];

const usuarios = [

    {
        nombre:'matheus',
        email:'matheus@gmail.com'
    },
    {
        nombre:'marcos',
        email:'marcos@gmail.com'

    },
    {
        nombre:'lucas',
        email:'lucas@gmail.com'
    },
    {
        nombre:'jão',
        email:'jão@gmail.com'
    }

];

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
