import express from "express";

import dados from "./src/data/dados.js";

const app = express();
const {varinhas, animais, pocoes} = dados;
const serverPort = 3000;

app.get('/', (req, res) => {
    res.send("Bem vindo a HOGWARTS!")
})
app.get("/bruxos/:id", (req, res) => {

    const id = parseInt(req.params.id);
        const bruxo = bruxos.find((b) => b.id === id);

app.get("/bruxos/nome/:nome", (req, res) => {
    let nome = req.params.nome.toLowerCase();
    const bruxosEncontrados = bruxos.filter((b) => b.nome.toLowerCase().includes(nome));

    if (bruxosEncontrados.length > 0) {
       res.status(200).json(bruxosEncontrados);
    } else {
        res.status(404).json({
      mensagem: "Bruxo não encontrado!"
    });
}
});

app.get("/bruxos/casa/:casa", (req, res) => {
    let casa = req.params.casa;
    const BruxosdaCasa = casa.filter((b) => b.casa.toLowerCase().includes(casa));

    if(BruxosdaCasa.length > 0) {
       res.status(200).json(BruxosdaCasa);
    } else {
        res.status(404).json({
            mensagem: "Casa não encontrada."
        });
    }
});
if (bruxo) {
        res.json({
        success: true,
        message: `Bruxo ${bruxo.nome} encontrado! ⚡`,
         data: bruxo
 });
 } else {
    res.status(404).json({
    success: false,
    error: "Bruxo não encontrado 😕",
    message: `Nenhum bruxo com ID ${id} foi encontrado`,
    codigo: "WIZARD_NOT_FOUND"
        });
    }
});


app.get("/bruxos", (req, res) => {
    res.json({
        success: true,
        message: "Todos os bruxos de Hogwarts! 🏰",
        data: bruxos,
        total: bruxos.length
    });
});

app.get("/varinhas", (req, res) => {
    if (varinhas.length > 0) {
        res.status(200).json(varinhas);
    } else {
        res.status(404).json({
            mensagem: "nenhuma varinha foi encontrada 🎇"
        });
    }
});
app.get("/animais", (req, res) => {
    if (animais.length > 0) {
        res.status(200).json(animais);
    } else {
        res.status(404).json({
            mensagem: "nenhum animal foi encontrado 🦊"
        });
    }
});
app.get("/pocoes", (req, res) => {
    if (pocoes.length > 0) {
        res.status(200).json(pocoes);
    } else {
        res.status(404).json({
            mensagem: "nenhuma poção foi encontrada 🧪"
        });
    }
});

app.listen(serverPort, () => {
    console.log("🧙‍♂️ API dos Bruxos rodando na porta 3000! http://localhost:3000");
});