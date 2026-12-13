import { Logger } from "../core/Logger";
import { Client } from "../core/Client";

const logger = Logger("Events");

/**
 * @typedef IEvents
 * @property {import("discord.js").ClientEvents} name - The event to listen for.
 * @property {boolean} once - Whether to listen to this event only once since the Discord bot's start up.
 */

/**
 * @abstract
 * @implements {IEvents}
 */
class Event {
    /**
     * @public
     * @type {Client}
     * @description The client to use for core operations for Discord. */
    client;
    /**
     * @public
     * @abstract
     * @type {import("discord.js").ClientEvents} */
    name;
    /**
     * @public
     * @abstract
     * @type {boolean} */
    once;

    /**
     * @protected
     * @param {Client} client - The client to use for core operations for Discord. */
    constructor(client) {
        this.client = client;
    }

    /**
     * @public
     * @abstract
     * @param {unknown[]} context 
     * @returns {Promise<void>} */
    async run(...args) {
        logger.fatal(1, `run() method not implemented yet for Event '${this.name}'.`);
    }
}

export { Event };