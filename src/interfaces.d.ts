import {
    ClientEvents,
    GuildMember,
    Guild,
    User,
    Message,
    Role,
    GuildEmoji,
    Sticker,
    TextBasedChannel,
    DMChannel,
    PartialDMChannel,
    PartialGroupDMChannel,
    GuildStickerManager,
    Snowflake,
    BaseFetchOptions,
    GuildEmojiManager,
} from "discord.js";
import { UserResolvable, ChannelResolvable, ChannelTypes } from "./types";
import { Collection } from "qulity";
import { Client } from "./lib/core/Client";

export interface IPCContent {
    op: string;
    data?: unknown;
}

export interface IPCMessage {
    reply: (data: unknown) => void;
    content: IPCContent;
    repliable: boolean;
}

export interface ParseTimeData {
    /** Whether to parse the time from now or from a given time. */
    fromNow: boolean;
    /** Whether to include seconds in the parsed string. */
    includeSeconds: boolean;
    /** A string to append to the beginning of the parsed string. */
    base: string;
}

export interface ITime {
    /** The state of the timer. */
    state: "Completed" | "In Progress";
    /** Whether the time has changed. */
    changed: "lowered" | "none" | "raised";
    /** The current time. */
    current_time: number;
}

export interface IEvent {
    name: ClientEvents;
    once: boolean;
}

export interface CommandOptions {
    ensure?: {
        /** Ensures the user is cached before proceeding the command. */
        user?: boolean;
        /** Ensures the member is cached before proceeding the command. */
        member?: boolean;
    };
    /** Whether to defer the reply. */
    defer?: boolean;
    /** Whether the reply should be ephemeral. */
    ephemeral?: boolean;
    /** Checks if the id of the user is included in owner ids. */
    owner?: boolean;
}

export interface UpdateCommandOptions {
    guildId?: string;
    clear?: boolean;
}

export interface IPaginator<T> {
    /** Returns the current page including the items provided from the array. */
    current: T[];
    /** Return the amount of pages. */
    amount: number;
    /**
     * Displays the current page to the end page,examples:
     * - 1/5
     * - 7/20 */
    display: string;
}

export interface IEmbedTypes {
    Success: { icon: string; color: number };

    Cancel: { icon: string; color: number };
    Pushing: { icon: string; color: number };
    Blocked: { icon: string; color: number };
    Failed: { icon: string; color: number };

    LowLatency: { icon: string; color: number };
    NormalLatency: { icon: string; color: number };
    HighLatency: { icon: string; color: number };

    LowRisk: { icon: string; color: number };
    MediumRisk: { icon: string; color: number };
    HighRisk: { icon: string; color: number };

    ToggleOff: { icon: string; color: number };
    ToggleOn: { icon: string; color: number };

    Settings: { icon: string; color: number };
    Guilds: { icon: string; color: number };
    Bugs: { icon: string; color: number };
}

export interface IContext {
    /** The client instance. */
    client: Client;
    /** The user that triggered the command. */
    user: User;
    /** The member that triggered the command. */
    member: GuildMember | null;
    /** The guild the message was sent in. */
    guild: Guild;
    /**
     * Finds a user or guild by given identifier or object by given identifier or object.
     *
     * The identifier can be a string, a UserResolvable, or a Guild.
     * If the identifier is already an instance     . */
    find: (
        sort: "user" | "guild",
        identifier: string | UserResolvable | Guild
    ) => Promise<User | Guild | null>;
    /**
     * Finds a member, role, emoji, or sticker in the guild by given identifier or object.
     *
     * The identifier can be a string representing an emoji name, ID, or formatted emoji string
     * (e.g., `<:name:id>` or `<a:name:id>`), a UserResolvable, a Role, a GuildEmoji, or a Sticker.
     * If the identifier is already an instance of the respective type, it is returned directly.
     *
     * If no matching object is found in the cache, attempts to fetch it from the Discord API.
     * If the object is found and is part of the guild, it is returned directly.
     *
     * @param sort - The type of object to search for.
     * @param guild - The guild to search the object in.
     * @param identifier - The identifier to search for.
     * @returns The matching object, or null if not found or the guild is unavailable. */
    find(
        sort: "member" | "role" | "emoji" | "sticker",
        guild: Guild,
        identifier:
            | string
            | Exclude<UserResolvable, User | Message>
            | Role
            | GuildEmoji
            | Sticker
    ): Promise<GuildMember | Role | GuildEmoji | Sticker | null>;
    /**
     * Finds a message in a guild channel by given identifier.
     *
     * If the identifier is a string, it will match messages by content.
     * If the identifier is a message ID, it will match the message by ID.
     * If no matching message is found in the cache, attempts to fetch it from the Discord API.
     * If the message is found, it is returned directly.
     *
     * @param sort - The type of object to search for.
     * @param guild - The guild to search the object in.
     * @param channel - The channel to search the object in.
     * @param identifier - The identifier to search for.
     * @returns The matching message, or null if not found or the guild is unavailable. */
    find(
        sort: "message",
        guild: Guild,
        channel: Exclude<
            TextBasedChannel,
            DMChannel | PartialDMChannel | PartialGroupDMChannel
        >,
        identifier: string
    ): Promise<Message | null>;
    /**
     * Finds a channel in a guild by given identifier or object.
     *
     * The identifier can be a Channel object, a channel ID, or a channel name.
     * If the identifier is a string, it will also match channels by name.
     *
     * If no matching channel is found in the cache, attempts to fetch it from the Discord API.
     * If the channel is found and is part of the guild, it is returned directly.
     *
     * @param sort - The type of object to search for.
     * @param guild - The guild to search the object in.
     * @param type - The type of channel to search for.
     * @param identifier - The identifier to search for.
     * @returns The matching channel, or null if not found or the guild is unavailable. */
    find(
        sort: "channel",
        guild: Guild,
        type: ChannelTypes,
        identifier: unknown
    ): Promise<ChannelResolvable | null>;
    /**
     * Provides access to the emojis of the current guild.
     *
     * @returns An object containing:
     * - `cache`: The cache of emojis available in the guild, indexed by emoji ID.
     * - `base`: The base manager for guild emojis, providing additional methods and properties.
     * - `fetch`: A function to fetch emojis from the guild. Can be used to fetch a specific emoji by ID or to fetch all emojis if no ID is provided. */
    emojis: {
        cache: Collection<string, GuildEmoji>;
        base: GuildEmojiManager;
        fetch: {
            (id: Snowflake, options?: BaseFetchOptions): Promise<GuildEmoji>;
            (
                id?: undefined,
                options?: BaseFetchOptions
            ): Promise<Collection<Snowflake, GuildEmoji>>;
        };
    };
    /**
     * Provides access to the stickers of the current guild.
     *
     * @returns An object containing:
     * - `cache`: The cache of stickers available in the guild, indexed by sticker ID.
     * - `base`: The base manager for guild stickers, providing additional methods and properties.
     * - `fetch`: A function to fetch stickers from the guild. Can be used to fetch a specific sticker by ID or to fetch all stickers if no ID is provided. */
    stickers: {
        cache: Collection<string, Sticker>;
        base: GuildStickerManager;
        fetch: {
            (id: Snowflake, options?: BaseFetchOptions): Promise<Sticker>;
            (
                id?: Snowflake,
                options?: BaseFetchOptions
            ): Promise<Collection<Snowflake, Sticker>>;
        };
    };
    /** The message that triggered the command. */
    message: Message;
    /** The arguments passed to the command. */
    args: string[];
}

export interface ClientStatistics {
    guilds: number;
    channels: number;
    members: number;
    users: number;
    shards: number;
    ram_total: number;
    ram_used: number;
    ram_available: number;
    uptime: number;
}

/** Used for the blacklist interface for the Database interaction. */
export interface IBlacklist {
    /** The ID of the user, this is unique so the Database can store unique objects. */
    userId: string;
    /** The state of the user being blacklisted. */
    blacklisted: boolean;
    /** The reason for the user being blacklisted. */
    reason: string;
}

export interface FindOptions {
    value: string;
    /** NOTE: This options is only required/used for: "message" */
    channel?: Exclude<
        TextBasedChannel,
        DMChannel | PartialDMChannel | PartialGroupDMChannel
    >;
    /** NOTE: This options is only required/used for: "channel" */
    channel_type?: ChannelTypes;
    /** NOTE: This options is only required/used for:
     * - "member"
     * - "role"
     * - "emoji"
     * - "sticker"
     * - "channel" */
    guild?: Guild;
}
