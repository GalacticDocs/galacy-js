import {
    ChatInputCommandInteraction,
    MessagePayload,
    User,
    GuildMember,
} from "discord.js";
import { Client } from "../core/Client";
import { MessageEmbed } from "../utilities/embed/MessageEmbed";

/** @abstract */
class SlashCommand {
    /**
     * @public
     * @readonly
     * @type {Client}
     * @description The client to use for core operations for Discord. */
    client;
    /**
     * @public
     * @readonly
     * @type {string}
     * @description The directory in which this slash command is located. */
    directory;
    /**
     * @public
     * @abstract
     * @readonly
     * @type {import("discord.js").RESTPostAPIChatInputApplicationCommandsJSONBody}
     * @description The data of the slash command to parse to Discord. */
    commandData;
    /**
     * @public
     * @abstract
     * @readonly
     * @type {import("../../interfaces").CommandOptions}
     * @description The options to parse with the slash command. */
    commandOptions;

    /**
     * @protected
     * @param {Client} client - The client to use for core operations for Discord.
     * @param {string} directory - The directory in which this slash command is located. */
    constructor(client, directory) {
        this.client = client;
        this.directory = directory;
    }

    /**
     * @abstract
     * @param {import("./SlashCommand").SlashCommandContext} context
     * @returns {Promise<void>} */
    async exec(context) {
        throw new Error(
            `exec() method not implemented yet for Slash Command '${this.commandData.name}'.`
        );
    }
}

export { SlashCommand };
