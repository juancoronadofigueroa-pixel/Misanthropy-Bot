import { SlashCommandBuilder, EmbedBuilder } from "discord.js";

const gifs = {
  jugar: "https://pa1.aminoapps.com/6390/3fecfdd738cff3b2c7771b089a06cff6448c919d_hq.gif",
  abrazar: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3d2dDAwMWF3eHh4cGVlaWxjOWU1bmttNDhvM2pqZ3dvdDEzemszdSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oEduXpvBBIJBeRWKs/giphy.gif",
  golpear: "https://th.bing.com/th/id/R.846646aebf4ffc032fe87da1d22d5abc?rik=wIs5%2b4sUMJ4T8A&riu=http%3a%2f%2fpa1.narvii.com%2f5817%2fa5c8b2386c6009aac50f8f9ca34755e705e26663_hq.gif&ehk=RbYYu49SUiGciQf5VnaDMjOmDUOze6CVNN%2fL2npYtLM%3d&risl=&pid=ImgRaw&r=0",
  mirar: "https://pa1.aminoapps.com/6390/cbd147c4643086566af6330d4cc2452c1b6eeb88_hq.gif"
};

const frases = {
  jugar: [
    "{user} quiere jugar con {target}... suerte con eso. 🎮",
    "{user} se aburre y decide jugar solo... típico. 🎮",
    "Jugar con {target}? Bueno, al menos alguien intenta divertirse. 🎮"
  ],
  abrazar: [
    "Ugh, {user} abraza a {target}. No digas que no te lo advertí. 🤗",
    "{user} se abraza a sí mismo... feliz ahora? 🤗",
    "{user} intenta un abrazo con {target}... interesante elección. 🤗"
  ],
  golpear: [
    "{user} intenta golpear a {target}... mal intento. 👊",
    "{user} golpea el aire. Emocionante, ¿no? 👊",
    "{user} golpea a {target} con toda su fuerza... o eso cree. 👊"
  ],
  mirar: [
    "{user} mira fijamente a {target}... ¿y qué esperabas que pase? 👀",
    "{user} está siendo observado por {target}. Cuidado. 👀",
    "{user} mira a su alrededor, aburrido... 👀"
  ]
};

const gifsCoquetear = [
  "https://pa1.narvii.com/6155/52b1fa1bd57bd3ba1c006e26fd5d338effb433d9_hq.gif",
  "https://media.giphy.com/media/A4Firpezd3fuE/giphy.gif",
  "https://pa1.aminoapps.com/6352/1c77412c7a619409f1ed10f08555cb473224f6dd_hq.gif",
  "https://pa1.narvii.com/6364/155374b0f32292700c7cc48b7a1a07b826d8a7d4_hq.gif"
];

const frasesCoquetear = [
  "¿Hmm? Solo tengo un poco de calor… No mires mucho.",
  "No me mires demasiado… Bueno, quizás un poquito está bien.",
  "¿En verdad elegiste esa opción? Bah no importa, no me importa en absoluto..."
];

function fraseAleatoria(array, user, target) {
  const seleccion = array[Math.floor(Math.random() * array.length)];
  return seleccion.replace("{user}", user).replace("{target}", target || "nadie");
}

export default {
  data: new SlashCommandBuilder()
    .setName("interaccion")
    .setDescription("Misanthropy interactúa contigo con gifs y frases aleatorias 🎭")
    .addStringOption(option =>
      option
        .setName("accion")
        .setDescription("La acción que hará Misanthropy")
        .setRequired(true)
        .addChoices(
          { name: "🎮 Jugar", value: "jugar" },
          { name: "🤗 Abrazar", value: "abrazar" },
          { name: "👊 Golpear", value: "golpear" },
          { name: "👀 Mirar", value: "mirar" },
          { name: "😏 Ecchi", value: "coquetear" } // NUEVA ACCIÓN
        )
    )
    .addUserOption(option =>
      option
        .setName("objetivo")
        .setDescription("El usuario con quien interactuar")
        .setRequired(false)
    ),

  async execute(interaction) {
    const accion = interaction.options.getString("accion");
    const objetivoUser = interaction.options.getUser("objetivo");

    let nombreObjetivo = "nadie";
    if (objetivoUser) {
      const miembro = await interaction.guild.members.fetch(objetivoUser.id);
      nombreObjetivo = miembro.displayName;
    }


    const nombreUsuario = interaction.member.displayName;

    let embed;

    if (accion === "coquetear") {
      const gif = gifsCoquetear[Math.floor(Math.random() * gifsCoquetear.length)];
      const frase = frasesCoquetear[Math.floor(Math.random() * frasesCoquetear.length)];

      embed = new EmbedBuilder()
        .setTitle("Misanthropy… un poco traviesa 😏")
        .setDescription(frase)
        .setImage(gif)
        .setColor("#ff6f91")
        .setFooter({ text: "Misanthropy Bot - Tsundere Mode" });

    } else {
      const gif = gifs[accion] || gifs.mirar;
      const frase = fraseAleatoria(frases[accion], nombreUsuario, nombreObjetivo);

      embed = new EmbedBuilder()
        .setTitle(`Misanthropy: ${accion}`)
        .setDescription(frase)
        .setImage(gif)
        .setColor("#2f3136")
        .setFooter({ text: "Misanthropy Bot - Interacciones Aleatorias" });
    }

    await interaction.reply({ embeds: [embed] });
  },
};



