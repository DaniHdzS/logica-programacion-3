   function calcularFactorial() {

            let input = document.getElementById("numero").value;
            let numero = Number(input);
            let resultado = document.getElementById("resultado");

            // Validar entrada
            if (isNaN(numero) || input.trim() === "" || numero < 0) {
                resultado.innerHTML = "Error: Ingresa un número válido mayor o igual a 0.";
                return;
            }

            // Calcular factorial
            let factorial = 1;

            for (let i = 1; i <= numero; i++) {
                factorial *= i;
            }

            // Mostrar resultado
            resultado.innerHTML = `El factorial de ${numero} es: ${factorial}`;
        }

console.log(`El factorial de ${numero} es: ${factorial}`);
