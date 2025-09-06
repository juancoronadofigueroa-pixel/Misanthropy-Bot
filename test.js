import 'dotenv/config';
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const MODEL_URL = "https://api-inference.huggingface.co/models/TheBloke/wizardLM-7B-uncensored-GPTQ";

async function testMisanthropy(prompt) {
  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: `Eres Misanthropy, un bot sarcástico, irónico y modesto. Responde a lo siguiente de forma coherente y divertida:\n\n"${prompt}"`,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.7,
          top_p: 0.9
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`HF API error: ${response.status} - ${errText}`);
    }

    const data = await response.json();

    if (Array.isArray(data) && data[0]?.generated_text) {
      console.log("\n💬 Misanthropy responde:\n", data[0].generated_text.trim());
    } else {
      console.log("⚠️ No se generó respuesta coherente");
    }

  } catch (err) {
    console.error("❌ Error Hugging Face:", err.message);
  }
}

testMisanthropy("Hola Misanthropy, ¿qué opinas de los lunes?");
