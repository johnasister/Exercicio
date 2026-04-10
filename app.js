const alunoModel = require("./models/alunoModel")

//ALUNOS
alunoModel.adicionar("Ana", 30)
alunoModel.adicionar("Carlos", 22)


console.log("Alunos")
console.log(alunoModel.listar())

console.log("Deletando alunos")
alunoModel.deletar(2)
console.log(alunoModel.listar())

console.log("Atualizando")
alunoModel.alterar(1, "Marcos", 22)
console.log(alunoModel.listar())

    

/*
const alunoModel = require("./models/alunoModel")

// ALUNOS
alunoModel.adicionar("Joao", 15)
alunoModel.adicionar("Jheny", 16)

console.log("ALUNOS")
console.log(alunoModel.listar())
console.log("DELETANDO ALUNOS")
alunoModel.deletar(2)
console.log(alunoModel.listar())
console.log("ATUALIZANDO")
alunoModel.alterar(3, "Marcos", 16)
console.log(alunoModel.listar())
*/