import { Message, GuildMember, ThreadMember, Guild, User } from "discord.js";
import UserResolver from "../strict/User";
import { logger } from "../index";

/**
 * @typedef {Object} MemberResolverPayload
 * @property {Guild} guild - The guild of which the member should be fetched from.
 * @property {UserResolver} user_resolver - A fallback resolver to find users if not found in the guild.
 */

/**
 * A resolver for fetching `GuildMember` or `ThreadMember` from a guild.
 * This class uses a fallback `UserResolver` to find users if they are not found in the guild's cache.
 */
export default class MemberResolver {
    /**
     * @private
     * @description The guild from which members will be fetched.
     * @readonly
     * @type {Guild}
     */
    #guild;
    /**
     * @private
     * @description A fallback resolver used when a member cannot be found in the guild's cache.
     * @readonly
     * @type {UserResolver}
     */
    #user_resolver;

    /**
     * @public
     * @constructor
     * @param {MemberResolverPayload} payload - The payload containing the guild and user resolver.
     */
    constructor(payload) {
        this.#guild = payload.guild;
        this.#user_resolver = payload.user_resolver;
    }

    /**
     * @public
     * @description
     * Resolves a member (or members) from the guild by a given identifier.
     * The identifier can be a `GuildMember`, `ThreadMember`, `Message`, or a `UserResolvable` (e.g., username, ID).
     *
     * - If the identifier is a `GuildMember`, it is returned directly.
     * - If the identifier is a `ThreadMember`, the associated `GuildMember` is returned.
     * - If the identifier is a `Message`, the associated `GuildMember` is returned.
     * - If the identifier is a string, it is matched against usernames, display names, or IDs.
     * - If the member is not found in the cache, the `UserResolver` is used to fetch the user, and the user is checked for guild membership.
     *
     * @param {import("../../../types").UserResolvable} identifier - The identifier to search for (can be a username, ID, or member object).
     * @returns {Promise<GuildMember | GuildMember[] | null>} A promise that resolves to:
     * - A single `GuildMember` if found.
     * - An array of `GuildMember` if multiple matches are found.
     * - `null` if the member is not found, the guild is unavailable, or an error occurs.
     *
     * @example
     * const member = await ctx.client.resolvers.member.get('UsER_Xd');
     * console.log(member.displayName);
     */
    async get(identifier) {
        if (!this.#guild.available) {
            logger.error(
                `Guild unavailable: ${this.#guild.name} (${this.#guild.id})`
            );
            return null;
        }

        if (identifier instanceof GuildMember) return identifier;
        if (identifier instanceof ThreadMember) return identifier.guildMember;
        if (identifier instanceof Message) return identifier.member;

        try {
            const filtered = this.#guild.members.cache.filter(
                (m) => m.displayName.toLowerCase() === identifier.toLowerCase()
            );
            if (filtered.size > 1) return filtered.toJSON();

            const processor = this.#guild.members.cache.find(
                (m) =>
                    m.user === identifier ||
                    m.user.username.toLowerCase() ===
                        identifier.toLowerCase() ||
                    m.user.displayName.toLowerCase() ===
                        identifier.toLowerCase() ||
                    m.user.id === identifier.replace(/[\\<>@!]/g, "") ||
                    m.id === identifier.replace(/[\\<>@!]/g, "")
            );

            if (!processor) {
                const user = await this.#user_resolver.get(identifier);
                if (!user) return null;

                return this.#user_resolver.isInGuild(user, this.#guild)
                    ? await this.#guild.members.fetch(user.id)
                    : null;
            }

            return processor;
        } catch (err) {
            logger.error(
                `An error occurred while trying to fetch User '${
                    typeof identifier === "string"
                        ? identifier
                        : identifier.username
                }', error:`,
                err
            );
            return null;
        }
    }
}
