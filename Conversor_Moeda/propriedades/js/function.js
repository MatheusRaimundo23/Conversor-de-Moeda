function converter() {
    const valorElemento = parseFloat(document.getElementById("valor").value);
    const moeda = document.getElementById("Moeda").value;
    const Resultado = document.getElementById("resultado");

    if (isNaN(valorElemento) || valorElemento <= 0) {
        Resultado.innerHTML = "Por favor, digite um valor válido.";
        return;
    }

    let taxa = 0;
    let simbolo = "";

    if (moeda === "Dolar") {
        taxa = 5.25;
        simbolo = "US$";
    } else if (moeda === "Euro") {
        taxa = 5.90;
        simbolo = "€";
    } else if (moeda === "Libra") {
        taxa = 6.90;
        simbolo = "£";
    }

    const conversao = (valorElemento / taxa).toFixed(2);
    Resultado.innerHTML = `O valor de R$ ${valorElemento} convertido para ${simbolo} é de ${simbolo} ${conversao}`;  
}

function Limpar() {
    document.getElementById('valor').value = ''; // limpa o input
    document.getElementById('resultado').innerHTML = ''; // limpa o resultado
}
