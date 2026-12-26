import { Message, GuildMember, ThreadMember, Guild, User } from "discord.js";
import { logger } from "../index";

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
     * @public
     * @constructor
     * @param {Guild} guild - The guild of which to fetch members from.
     */
    constructor(guild) {
        this.#guild = guild;
    }

    /**
     * @public
     * @description
     * Resolves a member (or members) from the guild by a given identifier.
     * Cached members are returned right away, uncached ones are fetched from the API, which may take longer.
     * >
     * - If the identifier is a `GuildMember`, it is returned directly.
     * - If the identifier is a `ThreadMember`, the associated `GuildMember` is returned.
     * - If the identifier is a `Message`, the associated `GuildMember` is returned.
     * - If the identifier is a string, it is matched against usernames, display names, or IDs.
     * - If the member is not found in the cache, the Discord API is used to fetch the user, and the user is checked for guild membership.
     *
     * @param {import("../../../types").UserResolvable} identifier - The identifier to search for (can be a username, mention, ID, or user/message/guildmember/threadmember object).
     * @returns {Promise<GuildMember | GuildMember[] | null>} A promise that resolves to:
     * - A single `GuildMember` if found.
     * - An array of `GuildMember` if multiple matches are found.
     * - `null` if the member is not found, the guild is unavailable, or an error occurs.
     *
     * @example
     * const member = await ctx.resolveMember("UsER_Xd");
     *
     * console.log(member); // If one: GuildMember { ... }
     * console.log(member); // If multiple: [GuildMember, GuildMember, GuildMember]
     */
    async resolve(identifier) {
        if (!this.#guild.available) {
            logger.error(
                `Guild unavailable: ${this.#guild.name} (${this.#guild.id})`
            );
            return null;
        }

        if (identifier instanceof User)
            return (
                (await this.#guild.members.fetch({
                    user: identifier,
                    force: true,
                })) || null
            );
        if (identifier instanceof GuildMember) return identifier;
        if (identifier instanceof ThreadMember) return identifier.guildMember;
        if (identifier instanceof Message) return identifier.member;

        try {
            const trimmed = identifier.trim();
            if (!trimmed) return null;

            const idMatch = trimmed.match(/^(?:<@!?(\d+)>|(\d+))$/);
            if (idMatch) {
                const userId = idMatch[1] ?? idMatch[2];
                const user = this.#guild.members.cache.has(userId)
                    ? this.#guild.members.cache.get(userId)
                    : await this.#guild.members.fetch({ user: userId });

                return user || null;
            }

            const filtered = this.#guild.members.cache.filter(
                (m) =>
                    m.displayName.toLowerCase() === identifier.toLowerCase() ||
                    m.user.displayName.toLowerCase() ===
                        identifier.toLowerCase() ||
                    m.user.username.toLowerCase() === identifier.toLowerCase()
            );

            return filtered.size === 1
                ? filtered.first() || null
                : filtered.size > 1
                  ? filtered.toJSON()
                  : null;
        } catch (err) {
            logger.error(
                `An error occurred while trying to fetch GuildMember '${
                    typeof identifier === "string" ? identifier : "..."
                }', error:`,
                err
            );
            return null;
        }
    }
}
