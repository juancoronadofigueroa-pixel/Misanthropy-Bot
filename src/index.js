// index.js
import { Client, GatewayIntentBits, Collection, Events } from "discord.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

// Crear cliente
const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

// Para __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Colección de comandos
client.commands = new Collection();

// Cargar comandos desde la carpeta "commands"
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs
  .readdirSync(commandsPath)
  .filter((file) => file.endsWith(".js"));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  console.log(`🔹 Intentando cargar comando: ${file}`);
  try {
    const commandModule = await import(`file://${filePath}`);
    const command = commandModule.default || commandModule;

    if (command?.data && command?.execute) {
      client.commands.set(command.data.name, command);
      console.log(`✅ Comando cargado: ${command.data.name}`);
    } else {
      console.warn(`⚠️ El comando en ${file} no tiene "data" o "execute".`);
    }
  } catch (error) {
    console.error(`❌ Error cargando comando ${file}:`, error);
  }
}

// Evento: bot listo
client.once(Events.ClientReady, (c) => {
  console.log(`\x1b[32m🤖 Misanthropy conectada como ${c.user.tag}\x1b[0m`);
});

// Evento: ejecución de comandos
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) {
    console.warn(`⚠️ Comando no encontrado: ${interaction.commandName}`);
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`❌ Error ejecutando ${interaction.commandName}:`, error);

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "Hubo un error ejecutando el comando.",
        ephemeral: true,
      });
    } else {
      await interaction.reply({
        content: "Hubo un error ejecutando el comando.",
        ephemeral: true,
      });
    }
  }
});

// Login con token del .env
client.login(process.env.DISCORD_TOKEN).then(() => {
  console.log("🔑 Login exitoso con token del .env");
});









