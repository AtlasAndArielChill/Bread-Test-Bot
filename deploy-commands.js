const { SlashCommandBuilder, Routes } = require("discord.js");
const { REST } = require("@discordjs/rest");
require("dotenv").config();

const CLIENT_ID = process.env.CLIENT_ID;
const TOKEN = process.env.DISCORD_BOT_TOKEN;

const commands = [
    new SlashCommandBuilder()
        .setName("msgserver")
        .setDescription("Sends a message to a channel.")
        .addChannelOption((option) =>
            option
                .setName("channel")
                .setDescription("The channel to send the message to.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("msg")
                .setDescription("The message to send.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("promote")
        .setDescription("Removes old roles and adds a new one to a user.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to promote.")
                .setRequired(true),
        )
        .addRoleOption((option) =>
            option
                .setName("role")
                .setDescription("The new role for the user.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("createrole")
        .setDescription("Creates a new role based on an existing one.")
        .addStringOption((option) =>
            option
                .setName("name")
                .setDescription("The name for the new role.")
                .setRequired(true),
        )
        .addRoleOption((option) =>
            option
                .setName("copy_from")
                .setDescription("The role to copy settings from.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("addrole")
        .setDescription("Adds a role to a user.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to add the role to.")
                .setRequired(true),
        )
        .addRoleOption((option) =>
            option
                .setName("role")
                .setDescription("The role to add.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("removerole")
        .setDescription("Removes a role from a user.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to remove the role from.")
                .setRequired(true),
        )
        .addRoleOption((option) =>
            option
                .setName("role")
                .setDescription("The role to remove.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("deleterole")
        .setDescription("Deletes a specified role.")
        .addRoleOption((option) =>
            option
                .setName("role")
                .setDescription("The role to delete.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Checks the bot's latency."),
    new SlashCommandBuilder()
        .setName("avatar")
        .setDescription("Displays a user's avatar.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to get the avatar of.")
                .setRequired(false),
        ),
    new SlashCommandBuilder()
        .setName("ban")
        .setDescription("Bans a user from the server.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to ban.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("reason")
                .setDescription("The reason for the ban.")
                .setRequired(false),
        ),
    new SlashCommandBuilder()
        .setName("kick")
        .setDescription("Kicks a user from the server.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to kick.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("reason")
                .setDescription("The reason for the kick.")
                .setRequired(false),
        ),
    new SlashCommandBuilder()
        .setName("warn")
        .setDescription("Warns a user.")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to warn.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("reason")
                .setDescription("The reason for the warning.")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("purge")
        .setDescription("Deletes a number of messages.")
        .addIntegerOption((option) =>
            option
                .setName("amount")
                .setDescription("The number of messages to delete (1-100).")
                .setRequired(true),
        ),
    new SlashCommandBuilder()
        .setName("embed")
        .setDescription("Sends a custom embed message.")
        .addChannelOption((option) =>
            option
                .setName("channel")
                .setDescription("The channel to send the embed to.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("title")
                .setDescription("The title of the embed.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("description")
                .setDescription("The main body of the embed.")
                .setRequired(true),
        )
        .addStringOption((option) =>
            option
                .setName("color")
                .setDescription("The color of the embed (hex code).")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("author_name")
                .setDescription("The author's name.")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("author_url")
                .setDescription("The author's URL.")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("author_icon_url")
                .setDescription("The author's icon URL.")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("thumbnail_url")
                .setDescription("The thumbnail URL.")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("image_url")
                .setDescription("The image URL.")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("footer_text")
                .setDescription("The footer text.")
                .setRequired(false),
        )
        .addStringOption((option) =>
            option
                .setName("footer_icon_url")
                .setDescription("The footer icon URL.")
                .setRequired(false),
        )
        .addBooleanOption((option) =>
            option
                .setName("timestamp")
                .setDescription("Whether to include a timestamp.")
                .setRequired(false),
        ),
    new SlashCommandBuilder()
        .setName("tryouts")
        .setDescription("Starts the tryout process."),
    new SlashCommandBuilder()
        .setName("createchannel")
        .setDescription("Creates a new channel in the server.")
        .addStringOption((option) =>
            option
                .setName("name")
                .setDescription("The name for the new channel.")
                .setRequired(true),
        )
        .addChannelOption((option) =>
            option
                .setName("copy_from")
                .setDescription("The channel to copy permissions from.")
                .setRequired(false),
        ),
    new SlashCommandBuilder()
        .setName("createcategory")
        .setDescription("Creates a new category in the server.")
        .addStringOption((option) =>
            option
                .setName("name")
                .setDescription("The name for the new category.")
                .setRequired(true),
        )
        .addChannelOption((option) =>
            option
                .setName("copy_from")
                .setDescription("The category to copy permissions from.")
                .setRequired(false),
        ),
].map((command) => command.toJSON());

const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
    try {
        console.log("Started refreshing application (/) commands globally.");
        await rest.put(Routes.applicationCommands(CLIENT_ID), {
            body: commands,
        });
        console.log("Successfully reloaded application (/) commands globally.");
    } catch (error) {
        console.error("Error deploying global commands:", error);
    }
})();
