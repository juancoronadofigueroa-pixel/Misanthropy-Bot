import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("eightball")
    .setDescription("Hazle una pregunta a Misanthropy y recibe una respuesta."),
  async execute(interaction) {
    const respuestas = [
      "Sí… aunque no te convenga.",
      "No. Definitivamente no.",
      "Tal vez, pero no cuentes con ello.",
      "Probablemente… en tus sueños.",
      "Claro… si eres lo suficientemente ingenuo.",
      "No veo eso sucediendo.",
      "Las posibilidades son tan bajas como tu motivación.",
      "Sí… pero no para ti.",
      "Eso es un error esperando a suceder.",
      "No preguntes si no quieres la verdad."
    ];

    const respuestaElegida =
      respuestas[Math.floor(Math.random() * respuestas.length)];
    await interaction.reply(respuestaElegida);
  },
};
