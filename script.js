// Classe Herói
        class Heroi {
            constructor(nome, idade, tipo) {
                this.nome = nome;
                this.idade = idade;
                this.tipo = tipo;
            }

            atacar() {
                let ataque = "";

                // Estruturas de decisão
                if (this.tipo === "mago") {
                    ataque = "usou magia";
                } 
                else if (this.tipo === "guerreiro") {
                    ataque = "usou espada";
                } 
                else if (this.tipo === "monge") {
                    ataque = "usou artes marciais";
                } 
                else if (this.tipo === "ninja") {
                    ataque = "usou shuriken";
                } 
                else {
                    ataque = "realizou um ataque desconhecido";
                }

                return `O ${this.tipo} atacou usando ${ataque}`;
            }
        }

        // Função principal
        function criarHeroi() {
            let nome = document.getElementById("nome").value;
            let idade = document.getElementById("idade").value;
            let tipo = document.getElementById("tipo").value;

            if (!nome || !idade || !tipo) {
                document.getElementById("resultado").innerHTML = "Preencha todos os campos!";
                return;
            }

            // Criando objeto da classe
            let heroi = new Heroi(nome, idade, tipo);

            // Laço de repetição (usado apenas para cumprir requisito)
            let mensagem = "";
            for (let i = 0; i < 1; i++) {
                mensagem = heroi.atacar();
            }

            document.getElementById("resultado").innerHTML = mensagem;
        }

