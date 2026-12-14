import { Client } from "../core/Client";

/** @abstract */
class AppMenuCommand {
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
     * @description The directory in which this context menu command is located. */
    directory;
    /**
     * @public
     * @abstract
     * @readonly
     * @type {import("discord.js").RESTPostAPIContextMenuApplicationCommandsJSONBody}
     * @description The data of the context menu command to parse to Discord. */
    commandData;
    /**
     * @public
     * @abstract
     * @readonly
     * @type {import("../../interfaces").CommandOptions}
     * @description The options to parse with the context menu command. */
    commandOptions;

    /** 
     * @protected
     * @param {Client} client - The client to use for core operations for Discord.
     * @param {string} directory - The directory in which this context menu command is located. */
    constructor(client, directory) {
        this.client = client;
        this.directory = directory;
    }

    /** 
     * @abstract
     * @param {import("./AppMenuCommandContext").AppMenuCommandContext} context 
     * @returns {Promise<void>} */
    async exec(context) {
        throw new Error(`exec() method not implemented yet for Context Menu Command '${this.commandData.name}'.`);
    }
}

export { AppMenuCommand };