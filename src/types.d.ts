import {
    Message,
    User,
    GuildMember,
    ThreadMember,
    CategoryChannel,
    NewsChannel,
    StageChannel,
    TextChannel,
    ThreadChannel,
    VoiceChannel,
    MediaChannel,
    ForumChannel,
} from "discord.js";
import { IEmbedTypes } from "./interfaces";

type KeyofType<T> = keyof T;

/** A type used to Omit a property from a provided type but searches it strict instead of loose, which might error on normal Omit<T, K> */
export type StrictOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>> &
    Omit<T, K>;

/** This type is used to find `P` in `T` and return it as a type. */
export type FindProperty<T, P extends KeyofType<T>> = T[P] extends undefined
    ? unknown
    : T[P];

/** A type used to Extract a property from a provided type but searches it strict instead of loose, which might error on normal Extract<T, K> */
export type StrictExtract<T, K extends KeyofType<T>> = Extract<
    T,
    FindProperty<T, K>
>;

/** A type which creates a new object and omits the types that aren't defined */
export type PartialPick<T, K extends KeyofType<T>> = T[K] extends undefined
    ? never
    : Pick<T, K>;

export type ChannelTypes =
    | "category"
    | "news"
    | "media"
    | "text"
    | "thread"
    | "forum"
    | "stage"
    | "voice";

/** A type used to resolve a user from various input types. */
export type UserResolvable =
    | string
    | Message
    | User
    | GuildMember
    | ThreadMember;

/** A type used to represent different timestamp formats in Discord. */
export type DiscordTimestampType = "Minimal" | "Average" | "Long";

/** A type used to resolve a channel from various input types. */
export type ChannelResolvable =
    | CategoryChannel
    | NewsChannel
    | MediaChannel
    | TextChannel
    | ThreadChannel
    | ForumChannel
    | StageChannel
    | VoiceChannel;

/** A type used for values that can be executed in the database. */
export type ExecuteValues =
    | string
    | number
    | bigint
    | boolean
    | Date
    | null
    | Blob
    | Buffer
    | Uint8Array
    | ExecuteValues[]
    | { [key: string]: ExecuteValues };

export type EmbedTypes = KeyofType<IEmbedTypes>;