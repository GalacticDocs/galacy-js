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

/**
 * A utility class for building complex message component containers for Discord.js.
 * This class provides fluent methods to add various types of message components
 * (action rows, files, media, sections, etc.) and returns a final JSON structure
 * suitable for sending messages via Discord API.
 */
export class MessageContainer {
    /**
     * @private
     * @description Internal builder instance used to construct the message components.
     * This is a private property that manages the component structure and
     * handles the conversion to Discord API format.
     * @type {ContainerBuilder}
     */
    #container;

    /**
     * @public
     * @description Initializes a new MessageContainer instance.
     * Sets up the internal ContainerBuilder to manage component construction.
     * @constructor
     */
    constructor() {
        /**
         * @private
         * @description The internal builder instance that manages component construction.
         * @type {ContainerBuilder}
         */
        this.#container = new ContainerBuilder();
    }

    /**
     * @public
     * @description Adds one or more action row components to the container.
     * Accepts both raw Discord API components and builder instances.
     * @param {(import("discord.js").APIActionRowComponent<import("discord.js").APIComponentInMessageActionRow> | MessageActionRowComponentBuilder)[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    addActionRow(...components) {
        this.#container.addActionRowComponents(components);
        return this;
    }

    /**
     * @public
     * @description Adds one or more file components to the container.
     * Accepts both raw Discord API components and builder instances.
     * @param  {(import("discord.js").APIFileComponent | FileBuilder)[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    addFile(...components) {
        this.#container.addFileComponents(components);
        return this;
    }

    /**
     * @public
     * @description Adds one or more media gallery components to the container.
     * Accepts both raw Discord API components and builder instances.
     * @param {(import("discord.js").APIMediaGalleryComponent | MediaGalleryBuilder)[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    addMedia(...components) {
        this.#container.addMediaGalleryComponents(components);
        return this;
    }

    /**
     * @public
     * @description Adds one or more section components to the container.
     * Accepts both raw Discord API components and builder instances.
     * @param {(import("discord.js").APISectionComponent | SectionBuilder)[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    addSection(...components) {
        this.#container.addSectionComponents(components);
        return this;
    }

    /**
     * @public
     * @description Adds one or more separator components to the container.
     * Accepts both raw Discord API components and builder instances.
     * @param  {(import("discord.js").APISeparatorComponent | SeparatorBuilder)[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    addSeperator(...components) {
        this.#container.addSeparatorComponents(components);
        return this;
    }

    /**
     * @public
     * @description Adds one or more text display components to the container.
     * Accepts both raw Discord API components and builder instances.
     * @param {(import("discord.js").APITextDisplayComponent | TextDisplayBuilder)[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    addTextDisplay(...components) {
        this.#container.addTextDisplayComponents(components);
        return this;
    }

    /**
     * @public
     * @description Creates a custom component container with any component type.
     * This method allows adding arbitrary components (both raw API components and builders)
     * without needing to use individual add methods. It automatically converts
     * builder instances to their API format representation.
     * @template {APIComponent | ComponentBuilder} T
     * @param {T[]} components
     * @returns {MessageContainer} Returns this instance for method chaining.
     */
    createCustom(...components) {
        /** @type {APIComponent[]} */
        const comps = components.map((component) =>
            typeof component?.toJSON === "function"
                ? component.toJSON()
                : component
        );

        this.#container.components = comps;
    }

    /**
     * @public
     * @description Returns the final constructed message component container
     * in Discord API format. This is the result of all added components
     * and can be used directly when sending messages.
     * @getter
     * @returns {import("discord.js").APIContainerComponent} The configured container in Discord API format.
     */
    get build() {
        return this.#container.toJSON();
    }
}
