import {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events,
  REST,
  Routes,
} from "discord.js";
import { createServer } from "http";

// سيرفر صغير يخلّي البوت صاحي 24/7
const PORT = process.env.PORT || 3000;
createServer((req, res) => {
  res.writeHead(200);
  res.end("✅ البوت شغّال");
}).listen(PORT, () => {
  console.log(`🌐 Keep-alive server on port ${PORT}`);
});

const TOKEN = process.env.DISCORD_BOT_TOKEN;
if (!TOKEN) {
  console.error("❌ DISCORD_BOT_TOKEN is not set!");
  process.exit(1);
}

// ── Role IDs ──────────────────────────────────────────────────────────────────
const PROFESSION_ROLES = {
  blue:  "1531079025617932369", // شرطي
  red:   "1531079042365919242", // مسعف
  black: "1531079058157342761", // مجرم
};

const NOTIFY_ROLES = {
  notify1: "1531079064318775438", // الأخبار
  notify2: "1531079086162706513", // الشراكات
  notify3: "1531079080856911872", // اشعارات المجرمين
  notify4: "1531079070039801967", // اشعارات الشرطة
};

/** @type {Map<string, string>} channelId → messageId */
const lastSetupMsg = new Map();

// ── Embeds & Rows ─────────────────────────────────────────────────────────────
function buildProfessionEmbed() {
  return new EmbedBuilder()
    .setColor(0xff0000)
    .setTitle("🏙️ عرب سيتي — اختيار المهنة")
    .setDescription("اهلاً بك عزيزي العضو في قسم اختيار مهنتك\nالرجاء الضغط على احد الازرار التي تبي مهنتك بها")
    .setFooter({ text: "ARAB CITY RP" });
}

function buildProfessionRow() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("profession_blue").setLabel("شرطي")
      .setEmoji({ name: "LS_Police", id: "1523157032256147518" }).setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId("profession_red").setLabel("مسعف")
      .setEmoji({ name: "LS_Paramedic", id: "1523157054548742285" }).setStyle(ButtonStyle.Danger),
    new ButtonBuilder().setCustomId("profession_black").setLabel("مجرم")
      .setEmoji({ name: "2_black", id: "1523156982654046278" }).setStyle(ButtonStyle.Secondary),
  );
}

function buildNotifyEmbed() {
  return new EmbedBuilder()
    .setColor(0xff0000)
    .setTitle("🔔 عرب سيتي — اختيار الإشعارات")
    .setDescription("اهلاً بك عزيزي العضو في قسم اختيار الاشعارات التي تهتم بها")
    .setFooter({ text: "ARAB CITY RP" });
}

function buildNotifyRow() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("notify_1").setLabel("الأخبار")
      .setEmoji({ name: "2white", id: "1526341727298781314" }).setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId("notify_2").setLabel("الشراكات")
      .setEmoji({ name: "2white", id: "1526341727298781314" }).setStyle(ButtonStyle.Danger),
    new ButtonBuilder().setCustomId("notify_3").setLabel("اشعارات المجرمين")
      .setEmoji({ name: "2_black", id: "1523156982654046278" }).setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId("notify_4").setLabel("اشعارات الشرطة")
      .setEmoji({ name: "LS_Police", id: "1523157032256147518" }).setStyle(ButtonStyle.Primary),
  );
}

// ── Client ────────────────────────────────────────────────────────────────────
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

const rest = new REST({ version: "10" }).setToken(TOKEN);

client.once(Events.ClientReady, async (c) => {
  console.log(`✅ Logged in as ${c.user.tag}`);

  // حذف جميع slash commands
  try {
    await rest.put(Routes.applicationCommands(c.user.id), { body: [] });
    console.log("🗑️ Global slash commands cleared");
  } catch (err) {
    console.error("❌ Failed to clear global commands:", err.message);
  }
  for (const [guildId] of c.guilds.cache) {
    try {
      await rest.put(Routes.applicationGuildCommands(c.user.id, guildId), { body: [] });
      console.log(`🗑️ Guild slash commands cleared: ${guildId}`);
    } catch (err) {
      console.error(`❌ Failed to clear guild ${guildId}:`, err.message);
    }
  }
});

// ── Prefix Commands ───────────────────────────────────────────────────────────
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  const content = message.content.trim();

  if (content === "تس 1") {
    await message.delete().catch(() => {});
    const sent = await message.channel.send({
      embeds: [buildProfessionEmbed()],
      components: [buildProfessionRow()],
    });
    lastSetupMsg.set(message.channel.id, sent.id);
    return;
  }

  if (content === "تس 2") {
    await message.delete().catch(() => {});
    const prevId = lastSetupMsg.get(message.channel.id);
    if (prevId) {
      const prev = await message.channel.messages.fetch(prevId).catch(() => null);
      if (prev) await prev.delete().catch(() => {});
      lastSetupMsg.delete(message.channel.id);
    }
    await message.channel.send({
      embeds: [buildNotifyEmbed()],
      components: [buildNotifyRow()],
    });
    return;
  }
});

// ── Button Interactions ───────────────────────────────────────────────────────
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;
  const { customId } = interaction;

  // ── Profession Buttons ────────────────────────────────────────────────────
  if (customId.startsWith("profession_")) {
    const key = customId.replace("profession_", "");
    const newRoleId = PROFESSION_ROLES[key];
    if (!newRoleId) return interaction.reply({ content: "❌ خطأ في الإعداد.", flags: 64 });

    await interaction.deferReply({ flags: 64 });
    try {
      const member = await interaction.guild.members.fetch({ user: interaction.user.id, force: true });
      const removedRoleIds = [];

      for (const [k, roleId] of Object.entries(PROFESSION_ROLES)) {
        if (k !== key && member.roles.cache.has(roleId)) {
          await member.roles.remove(roleId);
          removedRoleIds.push(roleId);
        }
      }

      await member.roles.add(newRoleId);
      console.log(`✅ Profession: gave ${newRoleId}, removed [${removedRoleIds.join(",")}] — ${interaction.user.tag}`);

      const reply = removedRoleIds.length > 0
        ? `🔄 تم سحب منك مهنة ${removedRoleIds.map(id => `<@&${id}>`).join(", ")} واعطاك <@&${newRoleId}>`
        : `✅ تم اعطاك مهنة <@&${newRoleId}>`;

      await interaction.editReply({ content: reply });
    } catch (err) {
      console.error("❌ Profession button error:", err.message);
      await interaction.editReply({
        content: "❌ حدث خطأ — تأكد أن رتبة البوت أعلى من الرتب المطلوبة وعنده صلاحية Manage Roles.",
      }).catch(() => {});
    }
    return;
  }

  // ── Notification Buttons ──────────────────────────────────────────────────
  if (["notify_1", "notify_2", "notify_3", "notify_4"].includes(customId)) {
    const keyMap = { notify_1:"notify1", notify_2:"notify2", notify_3:"notify3", notify_4:"notify4" };
    const roleId = NOTIFY_ROLES[keyMap[customId]];
    if (!roleId) return interaction.reply({ content: "❌ خطأ في الإعداد.", flags: 64 });

    await interaction.deferReply({ flags: 64 });
    try {
      const member = await interaction.guild.members.fetch({ user: interaction.user.id, force: true });
      await member.roles.add(roleId);
      console.log(`✅ Notify: gave ${roleId} — ${interaction.user.tag}`);
      await interaction.editReply({ content: `✅ تم اعطاك اشعارات <@&${roleId}>` });
    } catch (err) {
      console.error("❌ Notify button error:", err.message);
      await interaction.editReply({
        content: "❌ حدث خطأ — تأكد أن رتبة البوت أعلى من الرتب المطلوبة وعنده صلاحية Manage Roles.",
      }).catch(() => {});
    }
    return;
  }
});

process.on("unhandledRejection", (err) => {
  console.error("🔥 Unhandled rejection:", err);
});

client.login(TOKEN);
