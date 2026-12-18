import { Message, GuildMember, ThreadMember, Guild, User } from "discord.js";
import UserResolver from "../strict/User";
import { logger } from "../index";

/**
 * @typedef {Object} MemberResolverPayload
 * @property {Guild} guild - The guild of which the member should be fetched from.
 * @property {UserResolver} user_resolver - The resolver which will be used instead if it couldn't be found by the member resolver.
 */

export default class MemberResolver {
    /**
     * @private
     * @readonly
     * @type {Guild}
     * @description The guild of which the member should be fetched from. */
    #guild;
    /**
     * @private
     * @readonly
     * @type {UserResolver}
     * @description The resolver which will be used instead if it couldn't be found by the member resolver. */
    #user_resolver;

    /**
     * @public
     * @param {MemberResolverPayload} payload - The payload to use for fetching members. */
    constructor(payload) {
        this.#guild = payload.guild;
        this.#user_resolver = payload.user_resolver;
    }

    /**
     * @public
     * @description
     * Finds a member in the guild by given identifier or object.
     *
     * The identifier can be a UserResolvable, which includes instances of
     * GuildMember, ThreadMember, and Message. If the identifier is a string,
     * it will match users by username, displayName, or user ID.
     *
     * If no matching member is found in the cache, it attempts to fetch the
     * user using the UserResolver and checks if the user is part of the guild.
     *
     * @param {import("../../../types").UserResolvable} identifier - The user identifier to search for.
     * @returns {Promise<GuildMember | GuildMember[] | null>} The matching GuildMember or ThreadMember, or null if not found
     * or the guild is unavailable. */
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

                return this.user_resolver.isInGuild(user, this.guild)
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
