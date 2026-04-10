let alunos = [] //funciona como um banco de dados simples

function listar(){ //
    return alunos
}

function adicionar(nome, idade){ //Parte responsavel por criar um novo aluno e gerar um ID para ele
    const novoAluno = {
        id: alunos.length + 1,
        nome,
        idade,
    }
    alunos.push(novoAluno)
}

function alterar(nome, idade){
    const aluno = alunos.find((a) => a.id === 1)
    return aluno
}

function deletar (nome, idade){
    const indice = alunos.findIndex((a) => a.id === 1)
    alunos.splice(indice, 1)
    return alunos
}

module.exports = { listar, adicionar, alterar, deletar };





/*
let alunos = [];

function listar() {
    return alunos;
}

function adicionar(nome, idade) {
    const novoAluno = {
        id: alunos.length + 1,
        nome,
        idade,
    };
    alunos.push(novoAluno);
}

function alterar(nome, idade) {
    const aluno = alunos.find((a) => a.id === 1);
    return aluno;
}

function deletar(nome, idade) {
    const indice = alunos.findIndex((a) => a.id === 1);
    alunos.splice(indice, 1);
    return alunos;
}

module.exports = {listar, adicionar, alterar, deletar};
*/