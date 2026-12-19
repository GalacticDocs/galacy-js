import {
    ChatInputCommandInteraction,
    MessagePayload,
    User,
    GuildMember,
} from "discord.js";
import { Client } from "../core/Client";
import { MessageEmbed } from "../utilities/embed/MessageEmbed";

/** 
 * @abstract
 * @description
 * Base class for all slash commands in a Discord bot. This class provides a
 * standardized structure for defining and executing slash commands with
 * access to the Discord client, command metadata, and configuration options.
 */
class SlashCommand {
    /**
     * @public
     * @description
     * The Discord.js `Client` instance used for interacting with the Discord API.
     * This provides access to the bot's functionality, such as handling interactions
     * and managing guilds.
     * @readonly
     * @type {Client}
     */
    client;
    /**
     * @public
     * @description
     * The directory path where this slash command is located. This is used for
     * organizing commands in a file structure, especially when using modular
     * command systems.
     * @readonly
     * @type {string}
     */
    directory;
    /**
     * @public
     * @description
     * The raw data structure representing the slash command as it will be sent
     * to Discord's API. This includes the command name, description, options,
     * and other metadata required for registration.
     * @abstract
     * @readonly
     * @type {import("discord.js").RESTPostAPIChatInputApplicationCommandsJSONBody}
     */
    commandData;
    /**
     * @public
     * @description
     * Additional configuration options for the slash command. These may include
     * permissions, cooldowns, default permissions, or other custom settings.
     * @abstract
     * @readonly
     * @type {import("../../interfaces").CommandOptions}
     */
    commandOptions;

    /**
     * @protected
     * @description
     * Constructor for the `SlashCommand` class. Initializes the client and directory
     * properties.
     * @constructor
     * @param {Client} client - The Discord client instance.
     * @param {string} directory - The directory path where this command is located.
     */
    constructor(client, directory) {
        this.client = client;
        this.directory = directory;
    }

    /**
     * @abstract
     * @description
     * The main execution method for the slash command. Must be overridden by
     * subclasses to define the logic for handling the command. This method is
     * called when the command is invoked by a user.
     * @param {import("./SlashCommand").SlashCommandContext} context
     * @returns {Promise<void>}
     * @example
     * // Note that this is a base setup, it may vary per slash command.
     * import { SlashCommand } from "../lib/index";
     * 
     * export default class PingCommand extends SlashCommand {
     *      constructor(client, dir) {
     *          super(client, dir);
     *      }
     * 
     *      async exec(ctx) {
     *          await ctx.sendMessage("Pong!");
     *      }
     * }
     */
    async exec(context) {
        throw new Error(
            `exec() method not implemented yet for Slash Command '${this.commandData.name}'.`
        );
    }
}

export { SlashCommand };
