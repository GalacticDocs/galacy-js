import { Logger } from "../core/Logger";
import { Client } from "../core/Client";
import { Events } from "discord.js";

const logger = Logger("Events");

/**
 * @typedef IEvents
 * @property {keyof import("discord.js").ClientEvents} name - The event to listen for.
 * @property {boolean} once - Whether to listen to this event only once since the Discord bot's start up.
 */

/**
 * @abstract
 * @implements {IEvents}
 * @description
 * Base class for all custom events. Provides a standardized structure for
 * event handling with a `Client` instance, event name, and whether the event
 * should run once.
 */
class Event {
    /**
     * @public
     * @description
     * The Discord client instance used for event execution. This provides access
     * to the bot's functionality, such as interacting with guilds, users, and
     * message channels.
     * @type {Client}
     */
    client;
    /**
     * @public
     * @description
     * The name of the event (e.g., "messageCreate", "guildMemberAdd"). This is
     * used to identify the event in the event emitter system.
     * @abstract
     * @type {keyof import("discord.js").ClientEvents}
     */
    event;
    /**
     * @public
     * @description
     * Whether the event should run only once. If `true`, the event will be
     * removed from the event emitter after the first execution.
     * @abstract
     * @type {boolean}
     */
    once;

    /**
     * @protected
     * @description
     * Constructor for the `Event` class. Initializes the `client` property.
     * @constructor
     * @param {keyof import("discord.js").ClientEvents} event - The event which has been triggered and should be listened for.
     * @param {Client} client - The client to use for core operations for Discord.
     */
    constructor(client, event) {
        this.client = client;
        this.event = event;
    }

    /**
     * @public
     * @description
     * The main execution method for the event. Must be overridden by subclasses
     * to define the logic for the event. This method is called when the event
     * is triggered.
     * @abstract
     * @param {unknown[]} args - Arguments passed to the event handler.
     * @returns {Promise<void>}
     * @example
     * // Note that this is a base setup, it may vary per event. 
     * import { Event } from "../lib/index";
     * 
     * export default class MessageCreateEvent extends Event {
     *      constructor(client) {
     *          super(client, "messageCreate");
     *
     *          this.once = false;
     *      }
     *
     *      async run(message) {
     *          if (message.content === "hello") {
     *              await message.reply("Hello, world!");
     *          }
     *      }
     * }
     */
    async run(...args) {
        logger.fatal(
            1,
            `run() method not implemented yet for Event '${this.name}'.`
        );
    }
}

export { Event };
