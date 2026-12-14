import {
    MessagePayload,
    User,
    GuildMember,
    ContextMenuCommandInteraction,
} from "discord.js";
import { Client } from "../core/Client";

class AppMenuCommandContext {
    /**
     * @public
     * @readonly
     * @type {Client} The client to use for core operations for Discord. */
    client;
    /**
     * @public
     * @readonly
     * @type {ContextMenuCommandInteraction} The interaction to use for main operations.
     */
    appCommand;

    /**
     * @param {Client} client - The client to use for core operations for Discord.
     * @param {ContextMenuCommandInteraction} appCommand - The interaction to use for main operations. */
    constructor(client, appCommand) {
        this.client = client;
        this.appCommand = appCommand;
    }

    /**
     * @public
     * The user which initiated the context menu command.
     * @returns {User} The user who ran the command. */
    get user() {
        return this.appCommand.user;
    }

    /**
     * @public
     * The member which initiated the context menu command.
     * @returns {GuildMember | null} The member who ran the command. */
    get member() {
        return this.appCommand.member;
    }

    /**
     * @public
     * Gets the member instance of the bot from the current guild.
     * @returns {GuildMember | null} The member instance of the Discord bot. */
    get me() {
        return this.appCommand.guild.members.cache.get(this.user.id) || null;
    }

    /**
     * @public
     * Replies with an embed message to a user.
     * @param {string} title - The category/title for the message embed.
     * @param {string} description - The description for the message embed.
     * @returns {Promise<void>} */
    async sendCustomMessage(title, description) {
        return await this.client.sendCustomAppMenuCmdMessage(
            this.appCommand,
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
        return await this.client.sendAppMenuCmdMessage(
            this.appCommand,
            options
        );
    }

    /**
     * @public
     * Replies with an embed message to a user with a certain theme.
     * @param {import("../../interfaces").EmbedTypes} theme - The theme of the message.
     * @param {string} title - The category/title for the message embed.
     * @param {string} description - The description for the message embed.
     * @returns {Promise<void>} */
    async sendThemedMessage(theme, title, description) {
        return await this.client.sendThemedAppMenuCmdMessage(
            this.appCommand,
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

export { AppMenuCommandContext };
