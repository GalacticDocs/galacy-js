import { User, Guild } from "discord.js";
import { Client } from "../../core/Client";

export default class UserResolver {
    /**
     * @private
     * @readonly
     * @type {Client}
     * @description The client which will be used for fetching users. */
    #client;

    /** @param {Client} client - The client which will be used for fetching users. */
    constructor(client) {
        this.#client = client;
    }

    /**
     * Finds a user in the cache, given a user identifier or object.
     *
     * The user identifier can be a User object, a user ID, or a user name.
     * If the identifier is a string, it will also match users by name.
     *
     * If no matching user is found in the cache, attempts to fetch it from the Discord API.
     * If the user is found, it is returned directly.
     *
     * @param {User | string | import("../../../types").UserResolvable} identifier - The user identifier to search for.
     * @returns {Promise<User | null>} The matching user, or null if not found. */
    async get(identifier) {
        const processor = this.#client.users.cache.find(
            (u) =>
                u === identifier ||
            u.username.toLowerCase() === identifier.toLowerCase() ||
            u.id === identifier.replace(/[\\<>@!]/g, "")
        );
    }
}