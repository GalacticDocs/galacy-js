import {
    ContainerBuilder,
    ActionRowBuilder /*<AnyComponentBuilder>*/,
    FileBuilder,
    MediaGalleryBuilder,
    SectionBuilder,
    SeparatorBuilder,
    TextDisplayBuilder,
} from "discord.js";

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

    container(x) {
        return this.#container;
    }

    /**
     * @public
     * @param {(import("discord.js").APITextDisplayComponent | TextDisplayBuilder)[]} components - The text display components tyo add.
     * @returns {MessageContainer}
     */
    addTextDisplay(components) {
        this.#container.addTextDisplayComponents(components);
        return this;
    }
}
