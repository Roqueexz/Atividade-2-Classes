import Aluno from "./Aluno.js";

let  aluno1 = new Aluno("João", 12345, "Engenharia");
aluno1.estudar("Cálculo");
aluno1.entregarAtividade();

import Livro from "./Livro.js";
let livro1 = new Livro("1984", "George Orwell", 328);

livro1.ler();
livro1.exibirDetalhes();


import Carro from "./Carro.js";

let carro1 = new Carro("Toyota Corolla", 2020, "Prata");
carro1.acelerar(80);

const ligado = carro1.ligar();
console.log(`O carro está ${ligado ? "ligado" : "desligado"}.`);


