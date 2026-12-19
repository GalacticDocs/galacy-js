import { Client } from "../core/Client";

/**
 * @abstract
 * Base class for all context menu commands in the application.
 * This class provides a common structure and interface for context menu commands
 * and must be extended by concrete implementations.
 */
class AppMenuCommand {
    /**
     * @public
     * @readonly
     * @description
     * The Discord.js `Client` instance used for interacting with the Discord API.
     * This provides access to the bot's functionality, such as handling interactions
     * and managing guilds.
     * @type {Client}
     */
    client;
    /**
     * @public
     * @readonly
     * @description
     * The directory path where this context menu command is defined.
     * Used for locating related files or modules.
     * @type {string}
     */
    directory;
    /**
     * @public
     * @abstract
     * @readonly
     * @description
     * The raw data structure representing the context menu command as it will
     * be sent to Discord's API. This includes the command name, type, and metadata.
     * @type {import("discord.js").RESTPostAPIContextMenuApplicationCommandsJSONBody}
     */
    commandData;
    /**
     * @public
     * @abstract
     * @readonly
     * @description
     * Additional configuration and options for the context menu command.
     * This is typically used for custom behaviors or validation.
     * @type {import("../../interfaces").CommandOptions}
     */
    commandOptions;

    /** 
     * @protected
     * @description
     * Constructor for the `AppMenuCommand` base class. Initializes the `client` and `directory`
     * properties. This constructor is protected to enforce subclassing.
     * @constructor
     * @param {Client} client - The Discord.js `Client` instance.
     * @param {string} directory - The directory path where this command is defined.
     */
    constructor(client, directory) {
        this.client = client;
        this.directory = directory;
    }

    /**
     * @abstract
     * @description
     * Abstract method that must be implemented by subclasses to define the logic
     * of the context menu command. This method is called when the command is executed
     * in response to a user interaction.
     * @param {import("./AppMenuCommandContext").AppMenuCommandContext} ctx
     * @returns {Promise<void>}
     * @throws {Error}
     * Throws an error if the method is not overridden by a subclass.
     */
    async exec(ctx) {
        throw new Error(
            `The 'exec()' method must be implemented in a subclass of 'AppMenuCommand'. ` +
            `Command: '${this.commandData.name}'`
        );
    }
}

export { AppMenuCommand };