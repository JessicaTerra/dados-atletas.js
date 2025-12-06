        class Atleta {
            constructor(nome, idade, peso, altura, notas) {
                this.nome = nome;
                this.idade = idade;
                this.peso = peso;
                this.altura = altura;
                this.notas = notas;
                this.categoria = this.calculaCategoria();
                this.imc = this.calculaIMC();
                this.mediaValida = this.calculaMediaValida();
            }

            calculaCategoria() {
                if (this.idade >= 9 && this.idade <= 11) return "Infantil";
                if (this.idade >= 12 && this.idade <= 13) return "Juvenil";
                if (this.idade >= 14 && this.idade <= 15) return "Intermediário";
                if (this.idade >= 16 && this.idade <= 30) return "Adulto";
                return "Sem categoria";
            }

            calculaIMC() {
                return this.peso / (this.altura * this.altura);
            }

            calculaMediaValida() {
                const notasOrdenadas = [...this.notas].sort((a, b) => a - b);
                const notasValidas = notasOrdenadas.slice(1, 4); 
                const soma = notasValidas.reduce((acc, val) => acc + val, 0);
                return soma / notasValidas.length;
            }

            obtemNomeAtleta() { return this.nome; }
            obtemIdadeAtleta() { return this.idade; }
            obtemPesoAtleta() { return this.peso; }
            obtemNotasAtleta() { return this.notas; }
            obtemCategoria() { return this.categoria; }
            obtemIMC() { return this.imc; }
            obtemMediaValida() { return this.mediaValida; }
        }

        const form = document.getElementById("form-atleta");
        const resultadosDiv = document.getElementById("resultados");

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const nome = document.getElementById("nome").value;
            const idade = parseInt(document.getElementById("idade").value);
            const peso = parseFloat(document.getElementById("peso").value);
            const altura = parseFloat(document.getElementById("altura").value);
            const notas = [
                parseFloat(document.getElementById("nota1").value),
                parseFloat(document.getElementById("nota2").value),
                parseFloat(document.getElementById("nota3").value),
                parseFloat(document.getElementById("nota4").value),
                parseFloat(document.getElementById("nota5").value)
            ];

            const atleta = new Atleta(nome, idade, peso, altura, notas);

            const resultadoHTML = `
                <div class="resultado">
                    <strong>Nome:</strong> ${atleta.obtemNomeAtleta()}<br>
                    <strong>Idade:</strong> ${atleta.obtemIdadeAtleta()}<br>
                    <strong>Peso:</strong> ${atleta.obtemPesoAtleta()} kg<br>
                    <strong>Altura:</strong> ${atleta.altura} m<br>
                    <strong>Notas:</strong> ${atleta.obtemNotasAtleta().join(", ")}<br>
                    <strong>Categoria:</strong> ${atleta.obtemCategoria()}<br>
                    <strong>IMC:</strong> ${atleta.obtemIMC().toFixed(2)}<br>
                    <strong>Média válida:</strong> ${atleta.obtemMediaValida().toFixed(6)}
                </div>
            `;
            resultadosDiv.insertAdjacentHTML("beforeend", resultadoHTML);

            form.reset();
        });