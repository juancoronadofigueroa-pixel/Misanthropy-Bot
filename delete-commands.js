import { REST, Routes } from "discord.js";
import fs from "fs";
import { Client, GatewayIntentBits } from "discord.js";

const config = JSON.parse(fs.readFileSync("./config.json", "utf-8"));
const rest = new REST({ version: "10" }).setToken(config.token);

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once("ready", async () => {
  try {
    console.log("🗑️ Eliminando TODOS los comandos globales...");
    await rest.put(Routes.applicationCommands(config.clientId), { body: [] });
    console.log("✅ Comandos globales eliminados.");

    console.log("🔍 Obteniendo todos los guilds del bot...");
    const guilds = client.guilds.cache.map(g => g.id);

    for (const guildId of guilds) {
      console.log(`🗑️ Eliminando comandos en guild ${guildId}...`);
      await rest.put(Routes.applicationGuildCommands(config.clientId, guildId), { body: [] });
      console.log(`✅ Comandos eliminados en guild ${guildId}`);
    }

    console.log("🎉 ¡Todos los comandos globales y de guild eliminados!");
  } catch (error) {
    console.error("❌ Error eliminando comandos:", error);
  } finally {
    client.destroy();
  }
});

client.login(config.token);


