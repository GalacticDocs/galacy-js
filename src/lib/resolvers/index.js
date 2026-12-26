import { Logger } from "../core/Logger";
import { Client } from "../core/Client";

import MemberResolver from "./guild/Member";
import RoleResolver from "./Regular/Role";
import ChannelResolver from "./guild/Channel";
import EmojiResolver from "./Regular/Emoji";

import UserResolver from "./client/User";
import StrictChannelResolver from "./Strict/Channel";
import MessageResolver from "./Strict/Message";
import StrictEmojiResolver from "./Strict/Emoji";
import StickerResolver from "./Strict/Sticker";
import GuildResolver from "./Strict/Guild";

import {
    DMChannel,
    Guild,
    GuildEmoji,
    GuildMember,
    Message,
    PartialGroupDMChannel,
    Role,
    Sticker,
    ThreadMember,
    User,
} from "discord.js";

export const logger = Logger("Resolver");

export class Resolver {}
