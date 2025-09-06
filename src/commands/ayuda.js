import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ayuda")
    .setDescription("Muestra la lista de comandos disponibles."),
  async execute(interaction) {
    const ayudaTexto = `
**Comandos de Misanthropy**  
> /interaccion → Realiza acciones con mensajes personalizados de Misanthropy.
> /frase → Frases originales de Misanthropy.  
> /consejo → Consejos fríos o sarcásticos.  
> /eightball → Respuestas tipo bola 8 mágica.  
> /diagnostico → Diagnóstico privado por DM.  
> /hablar → Misanthropy dice lo que tú escribas.  
> /ayuda → Muestra este mensaje.  
> /ship → Haz un ship entre dos miembros.
    `;
    await interaction.reply(ayudaTexto);
  },
};
