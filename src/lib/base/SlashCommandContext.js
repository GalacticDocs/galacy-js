import {
    ChatInputCommandInteraction,
    MessagePayload,
    User,
    GuildMember,
} from "discord.js";
import { Client } from "../core/Client";
import { MessageEmbed } from "../utilities/embed/MessageEmbed";

class SlashCommandContext {
    /**
     * @public
     * @readonly
     * @type {Client}
     * @description The client to use for core operations for Discord. */
    client;
    /**
     * @public
     * @readonly
     * @type {ChatInputCommandInteraction} The interaction to use for main operations.
     */
    slashCommand;

    /**
     * @param {Client} client - The client to use for core operations for Discord.
     * @param {ChatInputCommandInteraction} slashCommand - The interaction to use for main operations. */
    constructor(client, slashCommand) {
        this.client = client;
        this.slashCommand = slashCommand;
    }

    /**
     * @public
     * @description The user which initiated the slash command.
     * @returns {User} The user who ran the command. */
    get user() {
        return this.slashCommand.user;
    }

    /**
     * @public
     * @description The member which initiated the slash command.
     * @returns {GuildMember | null} The member who ran the command. */
    get member() {
        return this.slashCommand.member;
    }

    /**
     * @public
     * @description Gets the member instance of the bot from the current guild.
     * @returns {GuildMember | null} The member instance of the Discord bot. */
    get me() {
        return this.slashCommand.guild.me || null;
    }

    /**
     * @public
     * @description Replies with an embed message to a user.
     * @param {string} title - The category/title for the message embed.
     * @param {string} description - The description for the message embed.
     * @returns {Promise<void>} */
    async sendCustomMessage(title, description) {
        return await this.client.sendCustomSlashCmdMessage(
            this.slashCommand,
            title,
            description
        );
    }

    /**
     * @public
     * Replies with a message to a user.
     * @param {string | MessagePayload | import("discord.js").InteractionReplyOptions} options - The options to send with the message.
     * @returns {Promise<void>} */
    async sendMessage(options) {
        return await this.client.sendSlashCmdMessage(
            this.slashCommand,
            options
        );
    }

    /**
     * @public
     * Replies with an embed message to a user with a certain theme.
     * @param {import("../../types").EmbedTypes} theme - The theme of the message.
     * @param {string} title - The category/title for the message embed.
     * @param {string} description - The description for the message embed.
     * @returns {Promise<void>} */
    async sendThemedMessage(theme, title, description) {
        return await this.client.sendThemedSlashCmdMessage(
            this.slashCommand,
            theme,
            title,
            description
        );
    }

    /**
     * @public
     * Translates the provided username into a human-readable string, escaping any possible markdown.
     * @param {string} username
     * @returns {string} A human-readable string */
    stringifyUsername(username) {
        let usrnm = "";

        for (const char of username.split("")) {
            const replacable = ["#", "~", "*", "_", "`", "|"].includes(char);

            usrnm += replacable ? `\\${char}` : char;
        }

        return usrnm;
    }

    /**
     * @public
     * Checks whether the user provided is the same as the user who ran the command.
     * @param {User} user - The user to check.
     * @returns {boolean} Whether the user is the same as the executor. */
    isSameSelfUser(user) {
        return user.id === this.user.id;
    }

    /**
     * @public
     * Checks whether the user provided is the same as the Discord bot.
     * @param {User} user - The user to check.
     * @returns {boolean} Whether the user provided is the same as the Discord bot. */
    isSameMeUser(user) {
        return user.id === this.me.user.id;
    }
}

export { SlashCommandContext };
