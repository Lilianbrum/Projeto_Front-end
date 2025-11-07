class Pessoa {
    constructor(nome, idade) {
        this.nome = nome,
            this.idade = idade
    }

    apresentar() {
        console.log("Olá, meu nome é " + this.nome "minha idade é" + 30);
    }


};

let p1 = new Pessoa("Ana", 30);
let p2 = new Pessoa("Bia", 40);

console.log(p1.nome + p1.idade);
p1.apresentar()