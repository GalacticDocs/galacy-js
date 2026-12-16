import { EmbedBuilder } from "discord.js";
import { EmbedThemes } from "./Themes";

export class MessageEmbed {
    /**
     * @public
     * @param {import("../../../types").KeyofType<typeof EmbedThemes>} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @returns {EmbedBuilder} The configured embed. */
    default(theme, title, description) {
        const thm = EmbedThemes[theme];
        const embed = new EmbedBuilder()
            .setAuthor({
                name: title,
                iconURL: thm.icon
            })
            .setColor(thm.color)
            .setDescription(description);
        
        return embed;
    }

    /**
     * @public
     * @param {import("./Themes").EmbedTypes} theme - The theme to assign to the embed.
     * @param {string} title - The title to assign to the embed.
     * @param {string} description - The description to assign to the embed.
     * @param {object} [others] 
     * @param {{ name: string; value: string; inline?: boolean }[]} [others.fields]
     * @param {{ url: string | null }} [others.thumbnail]
     * @param {{ url: string | null }} [others.image]
     * @param {{ text: string; iconURL?: string | null }} [others.footer]
     * @returns {EmbedBuilder} The configured embed. */
    custom(theme, title, description, others) {
        const embed = this.default(theme, title, description);

        if (others) {
            if (others.fields) embed.addFields(others.fields);
            if (others.thumbnail) embed.setThumbnail(others.thumbnail.url);
            if (others.image) embed.setImage(others.image.url);
            if (others.footer) embed.setFooter({
                text: others.footer.text,
                iconURL: others.footer
            });
        }

        return embed;
    }
}