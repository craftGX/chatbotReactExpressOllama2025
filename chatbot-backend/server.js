const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 5000; // ⚠️ ton backend doit écouter sur un autre port que Ollama

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // Appel vers Ollama (qui écoute sur 11434)
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral", // modèle téléchargé avec `ollama pull mistral`
      prompt: message,
      stream: false,
    });

    const botReply = response.data.response;
    res.json({ reply: botReply });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Erreur lors de la communication avec Ollama" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend démarré sur http://localhost:${PORT}`);
});
