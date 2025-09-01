const express = require("express");
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
  const ano = Number(req.params.ano); // pega o ano da URL

  if (isNaN(ano)) {
    return res.send("<h1>Erro: informe um ano válido!</h1>");
  }

  // regra do ano bissexto: Divisivel por 4 mas nao pode ser dividido por 100, exceto se for divisivel 400

  let mensagem;

  if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
    mensagem = `O ano ${ano} é bissexto`;
  } else {
    mensagem = `O ano ${ano} NÃO é bissexto`;
  }

  res.send(`<h1>${mensagem}</h1>`);
});


// Sempre a última linha
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});