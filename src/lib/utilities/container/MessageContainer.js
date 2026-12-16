import {
    ContainerBuilder,
    FileBuilder,
    MediaGalleryBuilder,
    SectionBuilder,
    SeparatorBuilder,
    TextDisplayBuilder,
    ButtonBuilder,
    ChannelSelectMenuBuilder,
    MentionableSelectMenuBuilder,
    RoleSelectMenuBuilder,
    StringSelectMenuBuilder,
    UserSelectMenuBuilder,
} from "discord.js";

/** @typedef {ButtonBuilder | ChannelSelectMenuBuilder | MentionableSelectMenuBuilder | RoleSelectMenuBuilder | StringSelectMenuBuilder | UserSelectMenuBuilder} MessageActionRowComponentBuilder */
/** @typedef {import("discord.js").APIActionRowComponent<import("discord.js").APIComponentInMessageActionRow> | import("discord.js").APIFileComponent | import("discord.js").APIMediaGalleryComponent | import("discord.js").APISectionComponent | import("discord.js").APISeparatorComponent | import("discord.js").APITextDisplayComponent} APIComponent */
/** @typedef {MessageActionRowComponentBuilder | FileBuilder | MediaGalleryBuilder | SectionBuilder | SeparatorBuilder | TextDisplayBuilder} ComponentBuilder */

export class MessageContainer {
    /**
     * @private
     * @type {ContainerBuilder}
     */
    #container;

    /** @public */
    constructor() {
        this.#container = new ContainerBuilder();
    }

    /**
     * @public
     * @param {(import("discord.js").APIActionRowComponent<import("discord.js").APIComponentInMessageActionRow> | MessageActionRowComponentBuilder)[]} components - The action row(s) component(s) to add to the container.
     * @returns {MessageContainer}
     */
    addActionRow(...components) {
        this.#container.addActionRowComponents(components);
        return this;
    }

    /**
     * @public
     * @param  {(import("discord.js").APIFileComponent | FileBuilder)[]} components - The file(s) component(s) to add to the container.
     * @returns {MessageContainer}
     */
    addFile(...components) {
        this.#container.addFileComponents(components);
        return this;
    }

    /**
     * @public
     * @param {(import("discord.js").APIMediaGalleryComponent | MediaGalleryBuilder)[]} components - The media component(s) to add to the container.
     * @returns {MessageContainer}
     */
    addMedia(...components) {
        this.#container.addMediaGalleryComponents(components);
        return this;
    }

    /**
     * @public
     * @param {(import("discord.js").APISectionComponent | SectionBuilder)[]} components - The section(s) component(s) to add to the container.
     * @returns {MessageContainer}
     */
    addSection(...components) {
        this.#container.addSectionComponents(components);
        return this;
    }

    /**
     * @public
     * @param  {(import("discord.js").APISeparatorComponent | SeparatorBuilder)[]} components - The seperator(s) component(s) to add to the container.
     * @returns {MessageContainer}
     */
    addSeperator(...components) {
        this.#container.addSeparatorComponents(components);
        return this;
    }

    /**
     * @public
     * @param {(import("discord.js").APITextDisplayComponent | TextDisplayBuilder)[]} components - The text display(s) component(s) to add to the container.
     * @returns {MessageContainer}
     */
    addTextDisplay(...components) {
        this.#container.addTextDisplayComponents(components);
        return this;
    }

    /**
     * @description Allows you to create a custom container within one function ({@link MessageContainer.build build} method not needed)
     * @template {APIComponent | ComponentBuilder} T 
     * @param {T[]} components - The components to add to the container. */
    createCustom(...components) {
        /** @type {APIComponent[]} */
        const comps = [];

        for (const component of components) {
            if (component instanceof FileBuilder) comps.push(component.toJSON());
            if (component instanceof MediaGalleryBuilder) comps.push(component.toJSON());
            if (component instanceof SectionBuilder) comps.push(component.toJSON());
            if (component instanceof SeparatorBuilder) comps.push(component.toJSON());
            if (component instanceof TextDisplayBuilder) comps.push(component.toJSON());

            comps.push(component);
        }

        this.#container.components = comps;
    }

    get build() {
        return this.#container.toJSON();
    }
}
