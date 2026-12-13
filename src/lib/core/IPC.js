import { Logger } from "./Logger";
import { Client } from "./Client";

class IPCClient {
    /** 
     * @private
     * @type {Client} The Discord client used for interacting with socket events. */
    client;
    /** 
     * @private
     * @type {ReturnType<typeof Logger>} Used to log any information regarding the socket interactions/events. */
    logger;

    /**
     * @param {Client} client - The Discord client used for interacting with socket events.
     * @param {ReturnType<typeof Logger>} logger - Used to log any information regarding the socket interactions/events.
     */
    constructor(client, logger) {
        this.client = client;
        this.logger = logger;
    }

    /**
     * @public
     * >
     * Handles incoming IPC messages and executes actions based on the message content.
     *
     * @param {import("../../interfaces").IPCMessage} message - The IPC message received, containing content that dictates the operation to perform.
     *
     * The function processes different types of operations specified in the message content, such as:
     * - "SlashCommandsUpdate": Updates client commands with the provided data.
     * - "ClientStatistics": Replies with the client's current statistics.
     * - "ActivityUpdate": Sets the client's activity based on the provided data.
     *
     * In case of an error, logs the error and replies with the error message.
     * @returns {Promise<void>} */
    async onMessage(message) {
        try {
            const content = message.content;

            switch (content.op) {
                case "SlashCommandsUpdate":
                    await this.client.interactions.updateClientCommands(
                        content.data
                    );
                    break;
            
                case "ClientStatistics":
                    message.reply(this.client.getStatistics());
                    break;

                case "ActivityUpdate":
                    this.client.user.setActivity(content.data);
                    break;
            }
        } catch (err) {
            this.logger.error(err);
            message.reply(err);
        }
    }

    /**
     * @public
     * >
     * Handles sending IPC messages to the socket.
     * 
     * @param {import("../../interfaces").IPCContent} content - The content to send with the message.
     * @param {boolean} repliable - Whether this message is able to reply towards to.
     * @returns {Promise<unknown>}
     */
    async send(content, repliable = false) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 30000).unref();

        return this.client.shard
            ?.send({ content, repliable, signal: controller.signal })
            .finally(() => clearTimeout(timeout));
    }

    /**
     * @public
     * >
     * Listens for messages.
     * @returns {void}
     */
    listen() {
        if (this.client.ready) return;

        this.client.shard?.parentPort?.on("message", (message) => this.onMessage(message));
        this.client.ready = true;
    }
}

export { IPCClient };