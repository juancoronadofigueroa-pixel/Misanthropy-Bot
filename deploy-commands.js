import { REST, Routes } from "discord.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configPath = path.join(__dirname, "config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

const commands = [];
const commandsPath = path.join(__dirname, "src", "commands");
 
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
const { default: command } = await import(`./src/commands/${file}`);

  if (command?.data) {
    commands.push(command.data.toJSON());
    console.log(`✅ Cargado: ${command.data.name}`);
  } else {
    console.warn(`⚠️ El comando ${file} no tiene "data".`);
  }
}

const rest = new REST().setToken(config.token);

(async () => {
  try {
    console.log(`🔄 Subiendo ${commands.length} comandos a Discord...`);

    await rest.put(
      Routes.applicationCommands(config.clientId),
      { body: commands }
    );

    console.log("✅ Comandos subidos correctamente.");
  } catch (error) {
    console.error("❌ Error al subir comandos:", error);
  }
})();

