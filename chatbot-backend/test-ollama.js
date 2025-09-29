const axios = require("axios");

async function testOllama() {
  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral",
      prompt: "Bonjour, qui es-tu ?",
      stream: false,
    });

    console.log(response.data.response);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}

testOllama();
