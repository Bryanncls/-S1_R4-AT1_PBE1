const express = require("express");
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {
  try {
    const { operacao, numUm, numDois } = req.query;

    const n1 = Number(numUm);
    const n2 = Number(numDois);

    if (isNaN(n1) || isNaN(n2)) {
      return res.status(400).send("Erro: numUm e numDois devem ser números!");
    }

    let resultado;

    if (operacao === "soma") {
      resultado = n1 + n2;
    } else if (operacao === "subtracao") {
      resultado = n1 - n2;
    } else if (operacao === "multiplicacao") {
      resultado = n1 * n2;
    } else if (operacao === "divisao") {
      if (n2 === 0) {
        return res.status(400).send("Erro: não é possível dividir por zero!");
      }
      resultado = n1 / n2;
    } else {
      return res
        .status(400)
        .send("Erro: operação inválida! Use soma, subtracao, multiplicacao ou divisao.");
    }

    res.send(`Resultado: ${resultado}`);
  } catch (error) {
    console.error(`Erro ao calcular: ${error}`);
    res.status(500).send("Erro interno no servidor!");
  }
});


// Sempre a última linha
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});