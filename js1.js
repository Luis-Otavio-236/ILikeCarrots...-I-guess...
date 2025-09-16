document.getElementById('precosForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede que a página recarregue

    // Ler os preços
    const precos = [
        parseFloat(document.getElementById('preco1').value),
        parseFloat(document.getElementById('preco2').value),
        parseFloat(document.getElementById('preco3').value),
        parseFloat(document.getElementById('preco4').value),
        parseFloat(document.getElementById('preco5').value)
    ];

    console.log(precos); // Verifique se os valores estão sendo lidos corretamente

    // Encontrar o índice do produto mais caro
    let indiceMaisCaro = 0;
    for (let i = 1; i < precos.length; i++) {
        if (precos[i] > precos[indiceMaisCaro]) {
            indiceMaisCaro = i;
        }
    }

    console.log('Índice do mais caro:', indiceMaisCaro);

    // Mostrar o resultado
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = `
        <p>O produto mais caro é o de índice (começando de 0): ${indiceMaisCaro}</p>
        <p>Preço: R$ ${precos[indiceMaisCaro].toFixed(2)}</p>
    `;
});