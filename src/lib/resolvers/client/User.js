import { User, Guild, GuildMember, ThreadMember, Message } from "discord.js";
import { Client } from "../../core/Client";
import { logger } from "../index";

/**
 * A utility class for resolving users from the Discord API or cache.
 * Provides methods to fetch users by ID, username, or mention, and check if a user is in a specific guild.
 */
export default class UserResolver {
    /**
     * @private
     * @readonly
     * @type {Client} - The Discord.js client instance.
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
     * @public
     * @description
     * Resolves a user (or users) from the client by a given identifier.
     * Cached users are returned right away, uncached ones are fetched from the API, which may take longer.
     * >
     * - If the identifier is a `User`, it is returned directly.
     * - If the identifier is a `GuildMember`, the associated `User` is returned.
     * - If the identifier is a `ThreadMember`, the associated `User` is returned.
     * - If the identifier is a `Message`, the associated `User` is returned.
     * - If the identifier is a string, it is matched against usernames, display names, or IDs.
     * - If the user is not found in the cache, the Discord API is used to fetch the user, and the user is checked for if it exists within the client.
     *
     * @param {User | string | import("../../../types").UserResolvable} identifier - The user identifier to search for. (can be a username, mention, ID, or user/message/guildmember/threadmember object).
     * @returns {Promise<User | User[] | null>} A promise that resolves to:
     * - A single `User` if found.
     * - An array of `User` if multiple matches are found.
     * - `null` if the user is not found, or an error occurs.
     *
     * @example
     * const user = await ctx.resolveUser("UsER_Xd");
     *
     * console.log(user); // If one: User { ... }
     * console.log(user); // If multiple: [User, User, User]
     */
    async resolve(identifier) {
        if (identifier instanceof User) return identifier;
        if (identifier instanceof GuildMember) return identifier.user;
        if (identifier instanceof ThreadMember) return identifier.user;
        if (identifier instanceof Message) return identifier.author;

        try {
            const trimmed = identifier.trim();
            if (!trimmed) return null;

            const idMatch = trimmed.match(/^(?:<@!?(\d+)>|(\d+))$/);
            if (idMatch) {
                const userId = idMatch[1] ?? idMatch[2];
                const user = this.#client.users.cache.has(userId)
                    ? this.#client.users.cache.get(userId)
                    : await this.#client.users.fetch(identifier, {
                          force: true,
                      });

                return user || null;
            }

            const filtered = this.#client.users.cache.filter(
                (u) =>
                    u.displayName.toLowerCase() === identifier.toLowerCase() ||
                    m.user.username.toLowerCase() === identifier.toLowerCase()
            );

            return filtered.size === 1
                ? filtered.first() || null
                : filtered.size > 1
                  ? filtered.toJSON()
                  : null;
        } catch (err) {
            logger.error(
                `An error has occurred while trying to fetch User '${typeof identifier === "string" ? identifier : "..."}', error:`,
                err
            );
        }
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
    static isInGuild(user, guild) {
        return guild.members.cache.has(user.id);
    }
}
