import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("hablar")
    .setDescription("Envía un mensaje como si fuera de Misanthropy.")
    .addStringOption((option) =>
      option
        .setName("mensaje")
        .setDescription("El mensaje que dirá Misanthropy.")
        .setRequired(true)
    ),
  async execute(interaction) {
    const mensaje = interaction.options.getString("mensaje");
    await interaction.reply(` ${mensaje}`);
  },
};

