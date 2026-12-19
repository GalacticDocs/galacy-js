import {
    red,
    yellow,
    green,
    cyan,
    bold,
    gray,
    white,
    redBright,
    blackBright,
} from "colorette";
import fs from "fs";
import { resolve } from "path";
import { getMonth } from "../utilities/Helpers";
import { CurrentFormattedTime } from "./Timer";

/**
 * @typedef ILogLevel
 * @property {import("colorette").Color} color
 * @property {string} label
 * @property {string} emoji
 */

/** @type {{ info: ILogLevel; debug: ILogLevel; warn: ILogLevel; error: ILogLevel; fatal: ILogLevel }} */
const logLevels = {
    info: { color: cyan, label: "INFO", emoji: "ℹ️" },
    debug: { color: green, label: "DEBUG", emoji: "🐛" },
    warn: { color: yellow, label: "WARN", emoji: "⚠️" },
    error: { color: redBright, label: "ERROR", emoji: "❌" },
    fatal: { color: red, label: "FATAL", emoji: "💀" },
};

/**
 * **!!! NEVER TOUCH NOR USE THIS FUNCTION ELSEWHERE !!!**
 *
 * @param {import("../../types").KeyofType<typeof logLevels>} level - The level of the log.
 * @param {string} name - The name to give to the log.
 * @param {any[]} message - The message to log to the console.
 * @returns {string} The formatted string, used to log to console. */
const formatLog = (level, name, ...message) => {
    const { color, label, emoji } = logLevels[level];
    const timestamp = CurrentFormattedTime(Date.now());

    return [
        `${blackBright("[")}${gray(timestamp)}${blackBright("]")}`,
        `${white("(")}${bold(color(name))}${white(")")}`,
        `${bold(color(`${label} ${emoji}`))}`,
        blackBright("➲"),
        !Array.isArray(message) ? message : message.join(" "),
    ].join(" ");
};

/**
 * Writes a log entry to a file based on the specified log level and message payload.
 *
 * @param {import("../../types").KeyofType<typeof logLevels>} level - The level of the log, determining its severity.
 * @param {string} payload - The message to be written to the log file.
 *
 * This function creates a directory structure for storing logs based on the
 * current date. If the necessary directories do not exist, they are created.
 * The log entry is then appended to a file named with the current day, inside
 * the appropriate directory for the current month and year. */
const writeFile = (level, payload) => {
    const date = new Date(Date.now());
    const filePath = resolve(
        process.cwd(),
        "logs",
        date.getFullYear().toString(),
        getMonth(date)
    );

    if (!fs.existsSync(filePath)) {
        fs.mkdirSync(filePath, { recursive: true });
    }

    fs.appendFileSync(
        resolve(filePath, `${date.getDate()}.log`),
        `[${logLevels[level].label}] ${payload}\n`,
        {
            encoding: "utf8",
        }
    );
};

/**
 * A logger that can be used to log messages to the console and log file.
 *
 * @param {string} name - The name of the logger, used to identify the logger in the
 *               		  log messages.
 *
 * @returns An object with the following methods.
 *
 *   - info: Logs an info message to the console and log file.
 *   - debug: Logs a debug message to the console and log file.
 *   - warn: Logs a warning message to the console and log file.
 *   - error: Logs an error message to the console and log file.
 *   - fatal: Logs a fatal error message to the console and log file, and then
 *            terminates the process with an exit code of 1. */
const Logger = (name) => {
    return {
        /**
         * Logs an informative message to the console and log file.
         *
         * @param {any[]} message - The message to be logged. This can be any type of
         *                  		data that can be  stringified.
         */
        info: (...message) => {
            writeFile("info", message.join(" "));

            const log = formatLog("info", name, message);
            console.log(log);
        },
        /**
         * Logs a debug message to the console and log file.
         *
         * @param {any[]} message - The message to be logged. This can be any type of
         *                  		data that can be  stringified. */
        debug: (...message) => {
            writeFile("debug", message.join(" "));

            const log = formatLog("debug", name, message);
            console.log(log);
        },
        /**
         * Logs a warning message to the console and log file.
         *
         * @param {any[]} message - The message to be logged. This can be any type of
         *                  		data that can be  stringified. */
        warn: (...message) => {
            writeFile("warn", message.join(" "));

            const log = formatLog("warn", name, message);
            console.log(log);
        },
        /**
         * Logs a warning message to the console and log file.
         *
         * @param {any[]} message - The message to be logged. This can be any type of
         *                  		data that can be  stringified. */
        error: (...message) => {
            writeFile("error", message.join(" "));

            const log = formatLog("error", name, message);
            console.log(log);
        },
        /**
         * Logs a warning message to the console and log file.
         *
         * @param {number} stop - The reason as of why the program was terminated.
         * @param {any[]} message - The message to be logged. This can be any type of
         *                  		data that can be  stringified. */
        fatal: (exitCode, ...message) => {
            writeFile("fatal", message.join(" "));

            const log = formatLog("fatal", name, message);
            console.log(log);

            process.exit(exitCode);
        },
    };
};

export { Logger };
