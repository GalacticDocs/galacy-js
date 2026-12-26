import {
    CategoryChannel,
    NewsChannel,
    MediaChannel,
    TextChannel,
    ThreadChannel,
    ForumChannel,
    StageChannel,
    VoiceChannel,
    Guild,
    Message,
    ChannelType,
} from "discord.js";
import { logger } from "../index";

export default class ChannelResolver {
    /**
     * @private
     * @description The guild from which channels will be fetched.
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
     * Resolves one or more channels in the guild from the given identifier.
     * Cached channels are returned right away, uncached ones are fetched from the API, which may take longer (this only counts if an ID or mention is provided).
     * >
     * - If the identifier is a `CategoryChannel`, it is returned directly.
     * - If the identifier is a `NewsChannel`, it is returned directly.
     * - If the identifier is a `MediaChannel`, it is returned directly.
     * - If the identifier is a `TextChannel`, it is returned directly.
     * - If the identifier is a `ThreadChannel`, it is returned directly.
     * - If the identifier is a `ForumChannel`, it is returned directly.
     * - If the identifier is a `StageChannel`, it is returned directly.
     * - If the identifier is a `VoiceChannel`, it is returned directly.
     * - If the identifier is a `Message`, the associated `GuildBasedChannel` is returned.
     * - If the identifier is a string, it is matched against names, IDs.
     * - If the channel is not found in the cache, the `StrictChannelResolver` is used to fetch the channel.
     *
     * @template {import("../../../types").ChannelResolvable} T
     * @param {"category" | "news" | "stage" | "text" | "thread_private" | "thread_public" | "voice" | "media" | "forum"} type - The type of channel to resolve.
     * @param {import("../../../types").ChannelResolvable | Message} identifier The identifier to search for (can be a name, ID, channel object, or message object).
     * @returns {Promise<T | T[] | null>} A promise that resolves to:
     * - A single `GuildBasedChannel` if found.
     * - An array of `GuildBasedChannel` if multiple matches are found.
     * - `null` if the channel is not found, the guild is unavailable, or an error occurs.
     *
     * @example
     * const channel = await ctx.resolveChannel("stage", "Casting");
     *
     * console.log(channel); // If one: StageChannel { ... }
     * console.log(channel); // If multiple: [StageChannel, StageChannel, StageChannel]
     */
    resolve(type, identifier) {
        if (!this.#guild.available) {
            logger.error(
                `Guild unavailable: ${this.#guild.name} (${this.#guild.id})`
            );
            return null;
        }

        if (identifier instanceof CategoryChannel) return identifier;
        if (identifier instanceof NewsChannel) return identifier;
        if (identifier instanceof MediaChannel) return identifier;
        if (identifier instanceof TextChannel) return identifier;
        if (identifier instanceof ThreadChannel) return identifier;
        if (identifier instanceof ForumChannel) return identifier;
        if (identifier instanceof StageChannel) return identifier;
        if (identifier instanceof VoiceChannel) return identifier;
        if (identifier instanceof Message) return identifier.channel;

        /** @type {import("../../../types").ChannelResolvable | null} */
        let chan = null;
        switch (type) {
            case "category":
                chan = this.#processChannel(
                    identifier,
                    ChannelType.GuildCategory
                );
                break;
            case "news":
                chan = this.#processChannel(
                    identifier,
                    ChannelType.GuildAnnouncement
                );
                break;
            case "media":
                chan = this.#processChannel(identifier, ChannelType.GuildMedia);
                break;
            case "text":
                chan = this.#processChannel(identifier, ChannelType.GuildText);
                break;
            case "thread_public":
                chan = this.#processChannel(
                    identifier,
                    ChannelType.PublicThread
                );
                break;
            case "thread_private":
                chan = this.#processChannel(
                    identifier,
                    ChannelType.PrivateThread
                );
                break;
            case "forum":
                chan = this.#processChannel(identifier, ChannelType.GuildForum);
                break;
            case "stage":
                chan = this.#processChannel(
                    identifier,
                    ChannelType.GuildStageVoice
                );
                break;
            case "voice":
                chan = this.#processChannel(identifier, ChannelType.GuildVoice);
                break;
        }

        return chan;
    }

    /**
     * @private
     * @description
     * Resolves a channel (or channels) from the guild by a given identifier and by the provided type.
     *
     * @template {import("../../../types").ChannelResolvable} T
     * @param {string} identifier - The identifier to search for (can be a name, mention, or ID).
     * @param {number} channelType - The type of the channel, which the channels will be filtered on for only that type.
     * @returns {T | T[] | null} A promise that resolves to:
     * - A single channel if found.
     * - An array of channels if multiple matches are found.
     * - `null` if the channel is not found, the guild is unavailable, or an error occurs.
     */
    async #processChannel(identifier, channelType) {
        if (!this.#guild.available) {
            logger.warn(
                `Guild unavailable: ${this.#guild.name} (${this.#guild.id})`
            );
            return null;
        }

        try {
            const trimmed = identifier.trim();
            if (!trimmed) return null;

            const idMatch = trimmed.match(/^(?:<#(\d+)>|(\d+))$/);
            if (idMatch) {
                const channelId = idMatch[1] ?? idMatch[2];
                const channel = this.#guild.channels.cache.has(channelId)
                    ? this.#guild.channels.cache.get(channelId)
                    : await this.#guild.channels.fetch(channelId);

                return channel?.type === channelType ? channel : null;
            }

            const filtered = this.#guild.channels.cache.filter(
                (c) =>
                    c.name.toLowerCase() === trimmed.toLowerCase() &&
                    c.type === channelType
            );

            return filtered.size === 1
                ? filtered.first() || null
                : filtered.size > 1
                  ? filtered.toJSON()
                  : null;
        } catch (err) {
            logger.error(`An error has occurred: ${err}`);
            return null;
        }
    }
}
