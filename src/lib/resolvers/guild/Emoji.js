import { Guild, Message, GuildEmoji } from "discord.js";
import { Client } from "../../core/Client";
import { logger } from "../index";

/**
 * A utility class for resolving emojis from the Discord API or cache.
 * Provides methods to fetch emojis by ID, username, or mention, and check if a user is in a specific guild.
 */
export default class EmojiResolver {
    /**
     * @private
     * @description The guild from which emojis will be fetched.
     * @readonly
     * @type {Guild}
     */
    #guild;

    /**
     * @public
     * @constructor
     * @param {Guild} guild - The guild of which to fetch emojis from.
     */
    constructor(guild) {
        this.#guild = guild;
    }

    /**
     * @public
     * @description
     * Resolves a emoji (or emojis) from the guild by a given identifier.
     * Cached emojis are returned right away, uncached ones are fetched from the API, which may take longer.
     * >
     * - If the identifier is a `GuildEmoji`, it is returned directly.
     * - If the identifier is a `Message`, it's included emojis are returned.
     * - If the identifier is a string, it is matched against names, mentions, or IDs.
     *
     * @param {"includes" | "default"} resultCheck - The way to check for emojis (included in names, name of a singular emoji, ID of a singular emoji).
     * @param {GuildEmoji | Message | string} identifier - The identifier to search for (can be a names, mentions, or ID or message/guildemojis object).
     * @returns {Promise<GuildEmoji | GuildEmoji[] | null>} A promise that resolves to:
     * - A single `GuildEmoji` if found.
     * - An array of `GuildEmoji` if multiple matches are found.
     * - `null` if the emoji is not found, the guild is unavailable, or an error occurs.
     *
     * @example
     * // Example 1 (included, checks if the provided string is included in several emoji names):
     * const emoji = await ctx.resolveEmoji("included", "wave"); // [GuildEmoji, GuildEmoji, GuildEmoji]
     *
     * // Example 2 (default, checks for names, mentions, or ID or message/guildemojis object):
     * const emoji = await ctx.resolveEmoji("default", "WumpusWaving"); // GuildEmoji
     *
     *
     * console.log(emoji); // Depending on resultCheck and identifier, either a singular or array of emojis.
     */
    async resolve(identifier) {
        if (!this.#guild.available) {
            logger.error(
                `Guild unavailable: ${this.#guild.name} (${this.#guild.id})`
            );
            return null;
        }

        if (identifier instanceof GuildEmoji) return identifier;

        let trimmed;
        if (identifier instanceof Message) {
            trimmed = identifier.content.trim();
            if (!trimmed) return null;

            const CUSTOM_EMOJI_RE = /<(a)?:([\w~]+):(\d+)>/g;
            // turn this into guild emoji instead of raw emojis
            return Array.from(trimmed.matchAll(CUSTOM_EMOJI_RE), (match) => ({
                animated: Boolean(match[1]),
                name: match[2],
                id: match[3],
                raw: match[0],
            }));
        }

        try {
            const filtered = this.#guild.emojis.cache.filter(
                (e) =>
                    e.name.toLowerCase() === identifier.toLowerCase() ||
                    `<:${e.name}:${e.id}>` === identifier ||
                    `<a:${e.name}:${e.id}>` === identifier
            );

            return filtered.size > 0 ? filtered.first() : null;
        } catch (err) {
            logger.error(
                `An error occurred while trying to fetch GuildEmoji '${
                    typeof identifier === "string" ? identifier : "..."
                }', error:`,
                err
            );
            return null;
        }
    }
}
