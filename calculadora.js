
let visor = document.getElementById("visor");

let botoes = document.querySelectorAll("button");

let primeiroNumero = "";

let operador = "";

let aguardandoSegundoNumero = false;

let resultadoMostrado = false;

botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        // Botao de limpar
        if (botao.textContent === "C") {

            visor.value = "";
            primeiroNumero = "";
            operador = "";
            aguardandoSegundoNumero = false;
            resultadoMostrado = false;

        // Botoes de operacao
        } else if (
            botao.textContent === "+" ||
            botao.textContent === "-" ||
            botao.textContent === "*" ||
            botao.textContent === "/"
        ) {

            primeiroNumero = Number(visor.value);
            operador = botao.textContent;
            aguardandoSegundoNumero = true;
            resultadoMostrado = false;
            visor.value = "";

        // Botao de igual
        } else if (botao.textContent === "=") {

            // Verifica se existe uma operacao
            if (operador === "" || visor.value === "") {
                return;
            }

            let segundoNumero = Number(visor.value);
            let resultadoFinal;

            if (operador === "+") {
                resultadoFinal = primeiroNumero + segundoNumero;

            } else if (operador === "-") {
                resultadoFinal = primeiroNumero - segundoNumero;

            } else if (operador === "*") {
                resultadoFinal = primeiroNumero * segundoNumero;

            } else if (operador === "/") {

                if (segundoNumero === 0) {
                    resultadoFinal = "Erro";

                } else {
                    resultadoFinal = primeiroNumero / segundoNumero;
                }
            }

            visor.value = resultadoFinal;

            aguardandoSegundoNumero = true;

            resultadoMostrado = true;

            operador = "";

        // Botoes numericos e ponto decimal
        } else {

            if (botao.textContent === "." && visor.value.includes(".")) {
                return;
            }

            if (resultadoMostrado === true) {

                visor.value = "";
                resultadoMostrado = false;

            }

            if (aguardandoSegundoNumero === true) {

                visor.value = botao.textContent;
                aguardandoSegundoNumero = false;

            } else {

                visor.value = visor.value + botao.textContent;

            }
        }

    });

});
