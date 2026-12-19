import { User, Guild } from "discord.js";
import { Client } from "../../core/Client";

/**
 * A utility class for resolving users from the Discord API or local cache.
 * Provides methods to fetch users by ID, username, or mention, and check if a user is in a specific guild.
 */
export default class UserResolver {
    /**
     * @private
     * @readonly
     * @type {Client}
     */
    #client;

    /**
     * @public
     * @constructor 
     * @param {Client} client - The Discord.js client instance.
     */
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
        const strictUser = await this.#client.users.fetch(identifier, {
            force: true,
        });

        return processor instanceof User ? processor : strictUser || null;
    }

    /**
     * @public
     * @description Checks if a user is a member of a specific guild.
     * @param {User} user - The user to check.
     * @param {Guild} guild - The guild to check against.
     * @returns {boolean} `true` if the user is in the guild, `false` otherwise.
     * @example
     * const isMember = ctx.client.resolvers.user.isInGuild(user, guild);
     */
    isInGuild(user, guild) {
        return guild.members.cache.has(user.id);
    }
}
