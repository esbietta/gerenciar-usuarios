const { expect } = require('chai');
const { retornarUsuario, adicionarNuevoUsuario } = require('../src/gerenciarUsuarios');

describe('Testar as funções de Gestão de Usuarios', function () {

    it('Validar que posso adicionar un nuevo usuario a la Lista', function () {
      //1.Adicionar un novo nome na lista de usuarios
       adicionarNuevoUsuario({
          nome: 'Maria',
          email:'maria@gmail.com'
                       
       });

      //2.Retornora la lista de usario na caixa lista de usuarios

      const listaDeUsuarios = retornarUsuario();

      //3.ompara si el novo nome esta no fim da lista de usuarios

     // expect(listaDeUsuarios.at(-1).nome).to.equal('Maria');
      //expect(listaDeUsuarios.at(-1).email).to.equals('maria@gmail.com');
      
      expect(listaDeUsuarios.at(-1)).to.eql(
        {
          nome: 'Maria',
          email:'maria@gmail.com'
                       
       }
      )
    });
});
