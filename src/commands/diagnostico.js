import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("diagnostico")
    .setDescription("Recibe un diagnóstico privado de Misanthropy."),
  async execute(interaction) {
    const emoji = "<:emo:1313138487444242442>";
    const diagnosticos = [
      "Diagnóstico: exceso de ilusiones y déficit de realismo.",
      "Diagnóstico: síndrome de expectativa no cumplida crónica.",
      "Diagnóstico: corazón roto… pero nada que valga la pena reparar.",
      "Diagnóstico: fatiga existencial.",
      "Diagnóstico: dependencia emocional de aprobación ajena.",
      "Diagnóstico: exceso de fe en la humanidad.",
      "Diagnóstico: tu vida necesita un reinicio… y quizá un formateo."
    ];

    const diagnosticoElegido =
      diagnosticos[Math.floor(Math.random() * diagnosticos.length)];

    try {
      await interaction.user.send(`${diagnosticoElegido} ${emoji}`);
      await interaction.reply({
        content: "Te he enviado un diagnóstico por mensaje privado.",
        ephemeral: true,
      });
    } catch (error) {
      await interaction.reply({
        content: "No puedo enviarte mensajes privados. Revisa tu configuración.",
        ephemeral: true,
      });
    }
  },
};
