const {
  Client,
  GatewayIntentBits,
  Partials,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require('discord.js');

const config = require('./config.json');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages
  ],
  partials: [Partials.Channel, Partials.Message, Partials.Reaction]
});

client.once('clientReady', () => {
  console.log(`✅ Bot siap sebagai ${client.user.tag}`);
});


// =========================
// 🎉 AUTO WELCOME PANEL
// =========================
client.on('guildMemberAdd', async (member) => {

  const channel = member.guild.channels.cache.get(process.env.WELCOME_CHANNEL);
  if (!channel) return;

  // 📊 Hitung jumlah member
  const memberCount = member.guild.memberCount;
  const formattedCount = String(memberCount).padStart(5, '0');

  // 📅 Format tanggal WIB
  const joinDate = new Date().toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta'
  });

  // 🎨 EMBED
  const embed = new EmbedBuilder()
    .setColor('#00ff9f') // neon green
    .setTitle('📚 Akademian Baru Tiba!')
    .setDescription(
`Selamat datang, ${member}

Kamu adalah pelajar ke-**${formattedCount}** di **Digiverse Institute**.

📌 **Mulai dari sini:**
📜 Peraturan: <#1491701488207138818>
📣 Pengumuman: <#1491648412653850657>
💬 Berkenalan: <#1491654662573658316>

━━━━━━━━━━━━━━━━━━━━━━
Bergabung pada **${joinDate} WIB**
━━━━━━━━━━━━━━━━━━━━━━`
    )
    .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
    .setImage('http://digiverseresidence.my.id/gate_welcome.png'); // ganti banner kamu

  // 🎮 BUTTON PANEL
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('verify')
      .setLabel('Verify')
      .setStyle(ButtonStyle.Success),

    new ButtonBuilder()
      .setCustomId('gamer')
      .setLabel('Gamer')
      .setStyle(ButtonStyle.Primary),

    new ButtonBuilder()
      .setCustomId('artist')
      .setLabel('Artist')
      .setStyle(ButtonStyle.Secondary)
  );

  channel.send({
    content: `👋 ${member}`,
    embeds: [embed],
    components: [row]
  });

});


// =========================
// 🎯 BUTTON ROLE SYSTEM
// =========================
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isButton()) return;

  const member = interaction.member;

  try {
    if (interaction.customId === 'verify') {
      await member.roles.add(process.env.STUDENT_ROLE);
      return interaction.reply({ content: '✅ Kamu sekarang adalah Student!', ephemeral: true });
    }

    if (interaction.customId === 'gamer') {
      await member.roles.add(process.env.GAMER_ROLE);
      return interaction.reply({ content: '🕹️ Role Gamer berhasil diberikan!', ephemeral: true });
    }

    if (interaction.customId === 'artist') {
      await member.roles.add(process.env.ARTIST_ROLE);
      return interaction.reply({ content: '🎨 Role Artist berhasil diberikan!', ephemeral: true });
    }

  } catch (err) {
    console.error(err);
    interaction.reply({ content: '❌ Terjadi error!', ephemeral: true });
  }
});

client.login(process.env.TOKEN);
