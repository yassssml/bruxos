import express from "express";
import bruxos from "./src/data/bruxos.js";

const app = express();
const serverPort = 3000;

// Rota GET by ID - A estrela do show! ⭐
app.get("/bruxos/:id", (req, res) => {
    // Pega o ID da URL
    const id = parseInt(req.params.id);
    
    // Busca o bruxo pelo ID
    const bruxo = bruxos.find(b => b.id === id);
    
    // Se encontrou, retorna os dados
    if (bruxo) {
        res.json({
            success: true,
            message: `Bruxo ${bruxo.nome} encontrado! ⚡`,
            data: bruxo
        });
    } else {
        // Se não encontrou, retorna erro 404
        res.status(404).json({
            success: false,
            error: "Bruxo não encontrado 😕",
            message: `Nenhum bruxo com ID ${id} foi encontrado`,
            codigo: "WIZARD_NOT_FOUND"
        });
    }
});

// Rota para buscar TODOS (para comparar)
app.get("/bruxos", (req, res) => {
    res.json({
        success: true,
        message: "Todos os bruxos de Hogwarts! 🏰",
        data: bruxos,
        total: bruxos.length
    });
});

app.listen(serverPort, () => {
    console.log("🧙‍♂️ API dos Bruxos rodando na porta 3000!");
});