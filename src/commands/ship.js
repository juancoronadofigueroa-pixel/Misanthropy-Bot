import { SlashCommandBuilder, EmbedBuilder } from "discord.js";

const gifs = {
  default: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc2pkZmQxcmZsOWRkdmJ5eDJ6OXYxc3IweXZzdzNwaXpjZHpxeWt4ZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/qscdhWs5o3yb6/giphy.gif",
  over70: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzRwbHdmc3k5dWNjdGFpNXFnb29jemRudXk1MDltaHEybTEzZm15MCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gy84qPkNTkgU/giphy.gif",
  under35: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3a2pyc2txOGoxdnQ5cjRhbHU2OTVhOGViNmhtY3NtN2xwOXdjb2hyOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/1DRmohFwA6cVO/giphy.gif",
  under15: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YzhiczBuNXQ3dDZ2MXhmMHducHduMjlwcHdvaDV4dDNkMjY3dHp2NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ikoUFi1tijWZG/giphy.gif",
  perfect: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYW90a2FldTlvZjhvb3ZucmFmZjdtc25saGZvMjBoNncwb2M3N3l2cyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gy84qPkNTkgU/giphy.gif",
  over50: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYW90a2FldTlvZjhvb3ZucmFmZjdtc25saGZvMjBoNncwb2M3N3l2cyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/W9MrfVxE4s2Zi/giphy.gif",
  extra: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MmtqZDNyMW1pbHNsaXJwaWdqY3M5bXpidjZ1eXhkcHZhODJwdjBiYyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/igW237MzXMI8g/giphy.gif",
};

const frases = {
  perfect: "Un amor que trasciende el tiempo y las estrellas, eterno y puro.",
  over70: "Quizás el destino aún tiene planes para ustedes, una chispa de esperanza.",
  over50: "No es perfecto, pero hay algo hermoso en esta conexión incompleta.",
  extra: "Un vínculo indefinido, en la penumbra de lo posible y lo imposible.",
  under35: "Como sombras distantes, separados por un muro invisible.",
  under15: "Un frío abismo donde los corazones se pierden sin encuentro.",
  default: "El misterio del amor, un enigma que solo el tiempo resolverá.",
};

const getDisplayName = async (interaction, user) => {
  if (!interaction.guild) return user.username;
  try {
    const member = await interaction.guild.members.fetch(user.id);
    return member ? (member.nickname ?? member.user.username) : user.username;
  } catch {
    return user.username;
  }
};

export default {
  data: new SlashCommandBuilder()
    .setName("ship")
    .setDescription("Genera un ship con estilo anime melancólico 💞.")
    .addUserOption((opt) =>
      opt.setName("usuario1").setDescription("Primer usuario").setRequired(true)
    )
    .addUserOption((opt) =>
      opt.setName("usuario2").setDescription("Segundo usuario").setRequired(true)
    ),

  async execute(interaction) {
    try {
      await interaction.deferReply();

      const user1 = interaction.options.getUser("usuario1");
      const user2 = interaction.options.getUser("usuario2");

      const nombre1 = await getDisplayName(interaction, user1);
      const nombre2 = await getDisplayName(interaction, user2);

      const porcentaje = Math.floor(Math.random() * 101);

      let gifUrl = gifs.default;
      let frase = frases.default;

      if (porcentaje === 100) {
        gifUrl = gifs.perfect;
        frase = frases.perfect;
      } else if (porcentaje > 70) {
        gifUrl = gifs.over70;
        frase = frases.over70;
      } else if (porcentaje >= 50) {
        gifUrl = gifs.over50;
        frase = frases.over50;
      } else if (porcentaje < 15) {
        gifUrl = gifs.under15;
        frase = frases.under15;
      } else if (porcentaje < 35) {
        gifUrl = gifs.under35;
        frase = frases.under35;
      } else {
        gifUrl = gifs.extra;
        frase = frases.extra;
      }

      const mitad1 = nombre1.slice(0, Math.floor(nombre1.length / 2));
      const mitad2 = nombre2.slice(Math.floor(nombre2.length / 2));
      const shipName = mitad1 + mitad2;

      const embed = new EmbedBuilder()
        .setTitle(`💞 Ship: ${nombre1} + ${nombre2}`)
        .setDescription(
          `Compatibilidad: **${porcentaje}%**\n` +
          `Nombre del ship: **${shipName}**\n\n` +
          `*${frase}*`
        )
        .setColor("#2f3136")
        .setImage(gifUrl)
        .setFooter({ text: "Misanthropy Bot - Estilo Anime Melancólico" })
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error("Error ejecutando /ship con displayName:", error);
      if (interaction.deferred) {
        await interaction.editReply("❌ Hubo un error ejecutando el comando.");
      } else {
        await interaction.reply({
          content: "❌ Hubo un error ejecutando el comando.",
          ephemeral: true,
        });
      }
    }
  },
};
