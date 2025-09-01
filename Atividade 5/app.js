const express = require("express");
const app = express();
const PORT = 8081;

// SAUDAÇÃO
app.get("/saudacao/:nome/:hora", (req, res) => {
  try {
    const { nome, hora } = req.params; // pega nome e hora da URL
    const horaNum = parseInt(hora);

    if (isNaN(horaNum) || horaNum < 0 || horaNum > 23) {
      return res.status(400).send("Erro: informe uma hora válida entre 0 e 23!");
    }

    let saudacao;

    if (horaNum >= 0 && horaNum < 12) {
      saudacao = "Bom dia";
    } else if (horaNum >= 12 && horaNum < 18) {
      saudacao = "Boa tarde";
    } else {
      saudacao = "Boa noite";
    }

    res.send(`${saudacao}, ${nome}!`);

  } catch (error) {
    console.error(`Erro ao gerar saudação: ${error}`);
    res.status(500).send("Erro ao processar a saudação!");
  }
});

// Sempre a última linha
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});