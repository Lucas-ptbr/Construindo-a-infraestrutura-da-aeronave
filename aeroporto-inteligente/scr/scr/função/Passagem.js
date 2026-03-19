
export default Passageiros;


class Passagem {
    constructor(nome, cpf, dataHora, dataNascimento) {

    this.nome= nome;
    this.cpf = cpf;
    this.dataHora = dataHora;
    this.dataNascimento = dataNascimento;
    }



    afterCheckInSeguranca(nome) {
        nome.realizarCheckInSeguranca();
    }                               
}

