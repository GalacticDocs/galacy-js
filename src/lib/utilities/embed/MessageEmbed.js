import { EmbedBuilder } from "discord.js";
import { EmbedThemes } from "./Themes";

/**
 * A utility class for building and configuring Discord message embeds.
 * This class provides fluent methods to create embeds with theme-based styling
 * and customizable fields, footers, and images, returning a final JSON structure
 * suitable for sending messages via Discord API.
 */
export class MessageEmbed {
    /**
     * @private
     * @description Internal builder instance used to construct the message embed.
     * This property manages the embed's structure, styling, and content.
     * @type {EmbedBuilder}
     */
    #embed;

    /**
     * @public
     * @description Initializes a new MessageEmbed instance.
     * Sets up the internal EmbedBuilder to manage embed construction.
     * @constructor
     */
    constructor() {
        /**
         * @private
         * @description The internal builder instance that manages embed construction.
         * @type {EmbedBuilder}
         */
        this.#embed = new EmbedBuilder();
    }

    /**
     * @public
     * @description Sets the basic properties of the embed (author, color, description)
     * using a predefined theme and returns the final embed in JSON format.
     * This is useful when you need the embed immediately in its final state.
     * @param {import("../../../types").KeyofType<typeof EmbedThemes>} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @returns {import("discord.js").APIEmbed} The configured embed in Discord API format. */
    default(theme, title, description) {
        const thm = EmbedThemes[theme];
        this.#embed //
            .setAuthor({
                name: title,
                iconURL: thm.icon,
            })
            .setColor(thm.color)
            .setDescription(description);

        return this.#embed.toJSON();
    }

    /**
     * @public
     * @description Sets the basic properties of the embed (author, color, description)
     * using a predefined theme and allows for advanced customization such as
     * adding fields, setting thumbnails, images, and footers.
     * @param {import("../../../types").KeyofType<typeof EmbedThemes>} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @param {object} [others] - Optional parameters for additional embed customization.
     * @param {{ name: string; value: string; inline?: boolean }[]} [others.fields] - Additional fields to add to the embed.
     * @param {{ url: string | null }} [others.thumbnail] - Thumbnail URL for the embed.
     * @param {{ url: string | null }} [others.image] - Image URL for the embed.
     * @param {{ text: string; iconURL?: string | null }} [others.footer] - Footer text and icon URL.
     * @returns {import("discord.js").APIEmbed} The configured embed to JSON. */
    custom(theme, title, description, others) {
        const thm = EmbedThemes[theme];
        this.#embed //
            .setAuthor({
                name: title,
                iconURL: thm.icon,
            })
            .setColor(thm.color)
            .setDescription(description);

        if (others) {
            if (others.fields) this.#embed.addFields(others.fields);
            if (others.thumbnail)
                this.#embed.setThumbnail(others.thumbnail.url);
            if (others.image) this.#embed.setImage(others.image.url);
            if (others.footer)
                this.#embed.setFooter({
                    text: others.footer.text,
                    iconURL: others.footer.iconURL,
                });
        }

        return this.#embed.toJSON();
    }
}
