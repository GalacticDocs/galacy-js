import { EmbedBuilder } from "discord.js";
import { EmbedThemes } from "./Themes";

export class MessageEmbed {
    /**
     * @private
     * @type {EmbedBuilder} */
    #embed;

    constructor() {
        this.#embed = new EmbedBuilder();
    }

    /**
     * @public
     * @param {import("../../../types").KeyofType<typeof EmbedThemes>} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @returns {EmbedBuilder} The configured embed. */
    default(theme, title, description) {
        const thm = EmbedThemes[theme];
        this.#embed //
            .setAuthor({
                name: title,
                iconURL: thm.icon,
            })
            .setColor(thm.color)
            .setDescription(description);

        return embed;
    }

    /**
     * @public
     * @param {import("../../../types").KeyofType<typeof EmbedThemes>} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @returns {import("discord.js").APIEmbed} The configured embed to JSON. */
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
     * @param {import("../../../types").KeyofType<typeof EmbedThemes>} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @param {object} [others]
     * @param {{ name: string; value: string; inline?: boolean }[]} [others.fields]
     * @param {{ url: string | null }} [others.thumbnail]
     * @param {{ url: string | null }} [others.image]
     * @param {{ text: string; iconURL?: string | null }} [others.footer]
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

        return embed.toJSON();
    }
}
