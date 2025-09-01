const express = require('express');
const app = express();
const PORT = 8081;

app.get('/operacao/:tipo', (req, res) => {
    const tipo = req.params.tipo;  // pega o tipo da operação (soma, subtracao, etc)
    const n1 = Number(req.query.numUm); // pega o primeiro número
    const n2 = Number(req.query.numDois); // pega o segundo número

    // verifica se os números são válidos
    if (isNaN(n1) || isNaN(n2)) {
        res.send("<h1>Erro: informe números válidos em numUm e numDois.</h1>");
        return; // encerra aqui
    }

    let resultado;

    if (tipo == "soma") {
        resultado = n1 + n2;
    } else if (tipo == "subtracao") {
        resultado = n1 - n2;
    } else if (tipo == "multiplicacao") {
        resultado = n1 * n2;
    } else if (tipo == "divisao") {
        if (n2 == 0) {
            res.send("<h1>Erro: divisão por zero não é permitida!</h1>");
            return;
        }
        resultado = n1 / n2;
    } else {
        res.send("<h1>Erro: operação inválida! Use soma, subtracao, multiplicacao ou divisao.</h1>");
        return;
    }

    res.send(`<h1>Resultado da ${tipo}: ${resultado}</h1>`);
});


// Sempre a última linha
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});