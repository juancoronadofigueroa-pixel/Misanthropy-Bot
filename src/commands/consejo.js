import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("consejo")
    .setDescription("Recibe un consejo de Misanthropy."),
  async execute(interaction) {
    const emoji = "<:emo:1313138487444242442>";
    const consejos = [
      "No lo intentes tanto… igual vas a fallar.",
      "Ignora a la gente. Ellos ya te ignoran.",
      "La vida no mejora, solo te acostumbras.",
      "Sonríe… confundirás a todos y no resolverás nada.",
      "Menos expectativas, menos decepciones.",
      "Si no tienes nada bueno que decir, cállate… como yo.",
      "La gente cambia, pero no siempre para bien.",
      "Recuerda: nada de esto importa realmente.",
      "El optimismo solo retrasa la decepción.",
      "Piensa antes de actuar… o mejor no actúes."
    ];

    const consejoElegido = consejos[Math.floor(Math.random() * consejos.length)];
    await interaction.reply(`${consejoElegido} ${emoji}`);
  },
};
