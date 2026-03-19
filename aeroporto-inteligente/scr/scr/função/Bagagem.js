class Bagagem {
 constructor(peso, limite, regras, itensPessoais) {
        
        this.peso = peso;
        this.limite = limite;
        this.regras = regras;
        this.itensPessoais = itensPessoais; 
    }

   
    realizarCheckInSeguranca() {
        this.peso = true;
        console.log(`Passageiro ${this.nome} passou pelo Raio-X e está na área de embarque.`);
    }

  
    corrigirNome(novoNome) {
        this.nome = novoNome;
        console.log(`Nome atualizado para: ${this.nome}`);
    }

}

export default Bagagem;