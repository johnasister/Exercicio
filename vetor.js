const alunos = [
    {id: 1, nome: "Ana"},
    {id: 2, nome: "Carlos"},
    {id: 3, nome: "Marcos"}
]

console.log(alunos)         //READ (ALTERAR)

//Trabalha com o objeto     //SERVE PARA FAZER O UPDATE
const aluno = alunos.find(a => a.id === 2)
console.log(aluno)


//TRABALHA COM A POSIÇÃO   //SERVE PARA DELETE (DELETAR)
const indice = alunos.findIndex(a => a.id === 2)
console.log(indice)

alunos.splice(indice, 1)
console.log(alunos)
