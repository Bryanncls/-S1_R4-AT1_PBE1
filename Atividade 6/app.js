const express = require("express");
const app = express();
const PORT = 8081;

// ROTA IMC
app.get("/imc", (req, res) => {
  try {
    const { peso, altura } = req.query; // comando para pegar o peso e altura
    
    // validação
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
      return res.status(400).send("Erro: informe peso e altura válidos!");
    }

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    // cálculo do IMC
    const imc = pesoNum / (alturaNum * alturaNum);

    let classificacao = imc < 40 ? "Baixo peso" :  imc < 80 ? "Peso normal":   imc < 120 ? "Sobrepeso" : imc < 160 ? "Obesidade" : "IMC Inválido";

    //  Comando para enviar o resultado
    res.status(200).send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);

  } catch (error) {
    console.error(`Erro ao calcular IMC: ${error}`);
    res.status(500).send("Erro ao processar o IMC!");
  }
});

// Sempre a última linha
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});