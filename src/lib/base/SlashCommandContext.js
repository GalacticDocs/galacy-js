import {
    ChatInputCommandInteraction,
    MessagePayload,
    User,
    GuildMember,
} from "discord.js";
import { Client } from "../core/Client";
import { MessageEmbed } from "../utilities/embed/MessageEmbed";

/**
 * A utility class that provides context and helper methods for handling
 * slash commands in a Discord application. This class encapsulates
 * the interaction and client instances, making it easy to access and
 * respond to user interactions.
 */
class SlashCommandContext {
    /**
     * @public
     * @description
     * The Discord.js `Client` instance used for interacting with the Discord API.
     * This is initialized via the constructor.
     * @readonly
     * @type {Client}
     */
    client;
    /**
     * @public
     * @description
     * The `ChatInputCommandInteraction` object representing the user's interaction
     * with the slash command. This provides access to the user, target, and
     * other metadata from the Discord API.
     * @readonly
     * @type {ChatInputCommandInteraction}
     */
    slashCommand;

    /**
     * @public
     * @description
     * Constructor for `SlashCommandContext`. Initializes the `client` and
     * `slashCommand` properties to provide context for the command execution.
     * @constructor
     * @param {Client} client - The Discord.js `Client` instance.
     * @param {ChatInputCommandInteraction} slashCommand - The interaction object from the slash command.
     */
    constructor(client, slashCommand) {
        this.client = client;
        this.slashCommand = slashCommand;
    }

    /**
     * @public
     * @description
     * Gets the user who executed the slash command.
     * @returns {User}
     * @example
     * const user = ctx.user;
     */
    get user() {
        return this.slashCommand.user;
    }

    /**
     * @public
     * @description
     * Gets the `GuildMember` object for the user who initiated the command, if
     * available. This is useful for checking member-specific permissions or
     * guild-specific data.
     * @returns {GuildMember | null} The member who ran the command.
     * @example
     * const member = ctx.member;
     */
    get member() {
        return this.slashCommand.member;
    }

    /**
     * @public
     * @description
     * Gets the `GuildMember` object representing the Discord bot itself in the
     * current guild. This is useful for checking bot-specific interactions or
     * permissions.
     * @returns {GuildMember | null} The member instance of the Discord bot.
     * @example
     * const botMember = ctx.me;
     */
    get me() {
        return this.slashCommand.guild.members.cache.get(this.user.id) || null;
    }

    /**
     * @public
     * @description
     * Sends a custom embed message to the user who triggered the command.
     * This method is useful for sending structured, formatted responses.
     * @param {string} title - The title of the embed.
     * @param {string} description - The description of the embed.
     * @returns {Promise<void>}
     * @example
     * await ctx.sendCustomMessage("Executed with ease!", "Your command was executed successfully.");
     */
    async sendCustomMessage(title, description) {
        return await this.client.sendCustomSlashCmdMessage(
            this.slashCommand,
            title,
            description
        );
    }

    /**
     * @public
     * @description
     * Sends a raw message to the user who triggered the command. This is
     * useful for sending simple text, embeds, or other message types directly.
     * @param {string | MessagePayload | InteractionReplyOptions} options - The options or content to send with the message.
     * @returns {Promise<void>}
     * @example
     * // Example #1
     * await ctx.sendMessage("Command executed successfully!");
     * // Example #2
     * await ctx.sendMessage({
     *      embeds: [
     *          new MessageEmbed()
     *              .default(
     *                  "Success",
     *                  "Executed with ease!",
     *                  "Your command was executed successfully."
     *              )
     *      ]
     * });
     */
    async sendMessage(options) {
        return await this.client.sendSlashCmdMessage(
            this.slashCommand,
            options
        );
    }

    /**
     * @public
     * @description
     * Sends an embed message with a specific theme to the user. This is useful
     * for branding or theming messages (e.g., Success, Cancel, Failed, Blocked, Pushed).
     * @param {import("../../types").EmbedTypes} theme - The theme of the message.
     * @param {string} title - The category/title for the message embed.
     * @param {string} description - The description for the message embed.
     * @returns {Promise<void>}
     * @example
     * await ctx.sendThemedMessage("Success", "Executed with ease!", "Your command was executed successfully.");
     */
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
     * @description
     * Translates the provided username into a human-readable string, escaping
     * any markdown characters to prevent formatting issues. This is useful
     * for safely displaying user names in messages.
     * @param {string} username - The username to be formatted.
     * @returns {string}
     * @example
     * const safeUsername = ctx.stringifyUsername("**__User__**`Nope`");
     * // Returns: "UserNope"
     */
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
     * @description
     * Checks whether the provided user is the same as the user who initiated
     * the command. This is useful for verifying if the user is the same as
     * the command executor.
     * @param {User} user - The user to compare.
     * @returns {boolean}
     * @example
     * const isSame = ctx.isSameSelfUser(user);
     */
    isSameSelfUser(user) {
        return user.id === this.user.id;
    }

    /**
     * @public
     * @description
     * Checks whether the provided user is the same as the Discord bot. This is
     * useful for verifying if the user is the bot itself, which can be helpful
     * in security checks or bot-specific logic.
     * @param {User} user - The user to compare.
     * @returns {boolean}
     * @example
     * const isBot = ctx.isSameMeUser(user);
     */
    isSameMeUser(user) {
        return user.id === this.me.user.id;
    }
}

export { SlashCommandContext };
