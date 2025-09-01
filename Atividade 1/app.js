const express = require("express");
const app = express();
const PORT = 8081;

// SOMA
app.get("/soma/:numUm/:numDois", (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const Resultado = parseFloat(numUm) + parseFloat(numDois);
    res.send(`Resultado da soma: ${Resultado}`);

  } catch (error) {
    console.error(`Erro ao somar: ${error}`);
    res.status(500).send("Erro ao processar a soma!");
  }
});

// SUBTRAÇÃO
app.get("/subtracao/:numUm/:numDois", (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const result = parseFloat(numUm) - parseFloat(numDois);

    res.send(`Resultado da subtração: ${result}`);
  } catch (error) {
    console.error(`Erro ao subtrair: ${error}`);
    res.status(500).send("Erro ao processar a subtração!");
  }
});

// MULTIPLICAÇÃO
app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const result = parseFloat(numUm) * parseFloat(numDois);

    res.send(`Resultado da multiplicação: ${result}`);
  } catch (error) {
    console.error(`Erro ao multiplicar: ${error}`);
    res.status(500).send("Erro ao processar a multiplicação!");
  }
});

// DIVISÃO
app.get("/divisao/:numUm/:numDois", (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    if (parseFloat(numDois) === 0) {
      return res.status(400).send("Erro: não é possível dividir por zero!");
    }

    const result = parseFloat(numUm) / parseFloat(numDois);
    res.send(`Resultado da divisão: ${result}`);
  } catch (error) {
    console.error(`Erro ao dividir: ${error}`);
    res.status(500).send("Erro ao processar a divisão!");
  }
});

// Sempre a última linha
app.listen(PORT, ()=> {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});