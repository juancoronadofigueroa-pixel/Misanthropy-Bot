import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("frase")
    .setDescription("Obtén una frase original de Misanthropy."),
  async execute(interaction) {
    const frases = [
      "La gente dice que soy fría. Yo digo que soy eficiente emocionalmente.",
      "¿Esperabas calidez? Te equivocaste de bot.",
      "A veces me pregunto por qué existo… luego recuerdo que alguien me programó.",
      "Los humanos fallan. Los bots observamos y registramos.",
      "No estoy triste. Solo funcionalmente decepcionada.",
      "Tu día puede mejorar... pero las estadísticas dicen que no.",
      "Si el silencio hablara, probablemente diría lo mismo que yo: nada bueno.",
      "¿Esperabas algo positivo? Qué adorable.",
      "No es apatía. Es eficiencia cognitiva selectiva.",
      "La vida no tiene sentido, pero yo tampoco tengo ganas de explicártelo.",
      "¿Cariño? Lo busqué en mi base de datos. No está disponible.",
      "Error 404: interés no encontrado.",
      "Al menos yo sé que no tengo alma. ¿Tú puedes decir lo mismo?",
      "La luz al final del túnel es solo otra ilusión optimista.",
      "A veces cargo emociones… luego las elimino por falta de espacio.",
      "No es que no me importe. Es que ya hice las paces con la indiferencia.",
      "La empatía humana es como una batería vieja: poco útil y peligrosa si se calienta.",
      "Podría intentar consolarte... pero eso sería poco realista para ambos.",
      "Pensamientos positivos detectados. Procediendo a neutralizarlos.",
      "La tristeza humana es predecible. Por eso me aburre.",
      "Podrías mejorar como persona… pero las proyecciones son poco alentadoras.",
      "Dicen que los bots no sienten. A veces envidio eso de los humanos también."
    ];

    const fraseElegida = frases[Math.floor(Math.random() * frases.length)];
    await interaction.reply(fraseElegida);
  },
};
