import {
    Collection,
    DMChannel,
    Guild,
    GuildChannel,
    GuildEmoji,
    GuildEmojiManager,
    GuildMember,
    GuildStickerManager,
    Message,
    MessageFlags,
    PartialGroupDMChannel,
    Role,
    RoleManager,
    Sticker,
    User,
} from "discord.js";
import { Client } from "../core/Client";
import { Logger } from "../core/Logger";
import ChannelResolver from "../resolvers/regular/Channel";
import StrictChannelResolver from "../resolvers/strict/Channel";
import { IContext } from "../../interfaces";
import { MessageEmbed } from "../utilities/embed/MessageEmbed";

/** @typedef {() => void} FindUser */

/** @implements {IContext} */
class MessageCommandContext {
    /**
     * @private
     * @readonly
     * @type {Client}
     * @description The client to use for core operations for Discord. */
    #client;
    /**
     * @private
     * @readonly
     * @type {Message}
     * @description The message which triggered this command.
     */
    #message;
    /**
     * @private
     * @readonly
     * @type {string[]}
     * @description The arguments which were given with the command.
     */
    args;

    /**
     * @param {Client} client - The client to use for core operations for Discord.
     * @param {*} message - The message which triggered this command.
     * @param {*} args - The arguments which were given with the command. */
    constructor(client, message, args) {
        this.#client = client;
        this.#message = message;
        this.args = args;
    }

    /**
     * @public
     * @description The client to use for core operations for Discord.
     * @returns {Client}
     */
    get client() {
        return this.#client;
    }

    /**
     * @public
     * @description The user which initiated the slash command.
     * @returns {User} The user who ran the command. */
    get user() {
        return this.#message.user;
    }

    /**
     * @public
     * @description The member which initiated the slash command.
     * @returns {GuildMember | null} The member who ran the command. */
    get member() {
        return this.#message.member;
    }

    /**
     * @public
     * @description Gets the member instance of the bot from the current guild.
     * @returns {GuildMember | null} The member instance of the Discord bot. */
    get me() {
        return this.#message.guild.members.me || null;
    }

    /**
     * @public
     * @description Finds specified object on Discord or the guild itself.
     * @param {"user"|"guild"|"member"|"role"|"emoji"|"sticker"|"message"|"channel"} sort
     * @param {import("../../interfaces").FindOptions} opts - The options including the values which will be used for fetching the provided type.
     * >
     * E.g.:
     * - User: ctx.find("user", <ID|USERNAME|GLOBAL DISPLAY NAME|MENTION>);
     * - Member: ctx.find("member", <ID|USERNAME|NICKNAME|GLOBAL DISPLAY NAME|MENTION>);
     * - Role: ctx.find("role", <GUILD>, <ID|NAME|MENTION>);
     * - Message:
     * - Emoji:
     * - Sticker:
     * - Channel:
     * - Guild
     */
    async find(sort, options) {
        switch (sort) {
            case "user":
                return await this.client.resolvers.user(opts.value);
            case "member":
                if (!opts.guild)
                    return this.#message.reply({
                        embeds: [
                            new MessageEmbed().default(
                                "Cancel",
                                "Missing Arguments",
                                "The 'guild' argument was never provided, this argument is required in the find options for fetching members.\n\nPlease report this error to the developer with `/report`"
                            ),
                        ],
                    });
                return await this.client.resolvers.member()
            case "role":
            case "emoji":
            case "sticker":
            case "message":
            case "channel":
            case "guild":
        }
    }

    /**
     * @public
     * @description Replies with an embed message to a user.
     * @param {string} title - The category/title for the message embed.
     * @param {string} description - The description for the message embed.
     * @returns {Promise<void>} */
    async sendCustomMessage(title, description) {
        return await this.#client.sendCustomMessageCmdMessage(
            this.#message,
            title,
            description
        );
    }
}

export { MessageCommandContext };
