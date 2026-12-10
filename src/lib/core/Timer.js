import moment from "moment";
const parsems = (async () => (await import("parse-ms")).default)();
import { Timestamps } from "./Time";

/** @typedef {"Minimal" | "Average" | "Long"} DiscordTimestampType */
/**
 * @typedef ParseTimeData
 * @property {boolean} fromNow - Whether to parse the time from now or from a given time.
 * @property {boolean} includeSeconds - Whether to include seconds in the parsed string.
 * @property {string} base - A string to append to the beginning of the parsed string.
 */
/**
 * @typedef ITime
 * @property {"Completed" | "In Progress"} state - The state of the timer.
 * @property {"lowered" | "none" | "raised"} changed - Whether the time has changed.
 * @property {number} current_time - The current time.
 */

/**
 * Creates a promise that resolves after a specified amount of time.
 *
 * @param {number} ms - The time in milliseconds to wait before resolving the promise.
 * @returns {Promise<void>} - A promise that resolves after the specified time. */
const Sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Parses a given time into a human-readable string, with optional parameters.
 *
 * @param {number} ms - The time in milliseconds to parse.
 * @param {ParseTimeData} [data] - An object containing various options to modify how the time is parsed.
 * @returns {Promise<string>} - A promise that resolves with a human-readable string representing the given time. */
const parseTime = async (
    ms,
    data = { fromNow: false, includeSeconds: false, base: "" }
) => {
    let base = data.base;
    const obj = data.fromNow
        ? (await parsems)(ms)
        : (await parsems)(Date.now() - ms);

    for (let i in obj) {
        if (
            obj[i] === 0 ||
            ["milliseconds", "microseconds", "nanoseconds"].includes(i) ||
            (!data.includeSeconds && i === "seconds")
        )
            continue;

        base += `${obj[i]} ${obj[i] === 1 ? i.slice(0, -1) : i} `;
    }

    return !base ? "Just now" : base + "ago";
};

/**
 * Gets the current time stats.
 *
 * @param {number} num - The number to get the time stats from.
 * @return {{ current: number; changed: ITime["changed"] }} */
const getTimeLength = (num) => {
    const str = num.toString();
    let i = num;
    /** @type {ITime["changed"]} */
    let c = "none";
    const sslt = str.split("");
    const s = sslt[sslt.length - 1];

    if (str.length === 1) {
        const arrHigh = [6, 7, 8, 9];
        const arrLow = [1, 2, 3, 4];
        if (arrHigh.includes(Number(s))) {
            i = 10;
            c = "raised";
        }
        if (arrLow.includes(Number(s))) {
            i = 5;
            c = "lowered";
        }

        return {
            current: i,
            changed: c,
        };
    }

    return {
        current: i,
        changed: "none",
    };
};

/**
 * Get the max time, translates to the highest amount allowed if specified is higher.
 *
 * @param {number} num - The number to verify.
 * @returns {number} - The number to return, max or current.
 */
const getMaxTime = (num) => {
    const max = 172800;

    if (num > max) {
        const toMinus = num - max;

        return num - toMinus;
    } else return num;
};

/**
 * Counts down from a given start number, pausing execution at 5-second intervals.
 *
 * @param {number} start - The initial number to count down from.
 * @returns {Promise<ITime>} A promise that resolves with an object containing the countdown state,
 *          any changes made to the start number, and the final current time. */
const countDown = async (start) => {
    const s = getTimeLength(start);
    let ss = s.current;

    while (ss > 0) {
        await Sleep(5 * Timestamps.SECOND);

        ss = ss - 5;
    }

    return {
        state: ss === 0 ? "Completed" : "In Progress",
        changed: s.changed,
        current_time: s.current,
    };
};

/**
 * Counts up to a given end number, pausing execution at 5-second intervals.
 *
 * @param {number} end - The final number to count up to.
 * @returns {Promise<ITime>} A promise that resolves with an object containing the countdown state,
 *          any changes made to the end number, and the final current time. */
const countUp = async (end) => {
    const e = getTimeLength(end);
    const ee = e.current;
    let s = 0;
    const maxEnd = getMaxTime(ee);

    while (s < maxEnd) {
        await Sleep(5 * Timestamps.SECOND);

        s = s + 5;
    }

    return {
        state: s === maxEnd ? "Completed" : "In Progress",
        changed: e.changed,
        current_time: s,
    };
};

const FooterTime = moment(Date.now()).format(
    "[The] Do [of] MMMM YYYY [@] h:mm:ss A"
);
/**
 * The footer text for the embeds.
 * These are displayed at the bottom of the embeds. */
const FooterText = `Requested at ${FooterTime}`;

/**
 * Formats a given time in milliseconds into a human-readable string.
 *
 * @param {number} ms - The time in milliseconds to be formatted.
 * @return {string} A human-readable string representation of the time. */
const CurrentFormattedTime = (ms) => {
    return moment(ms).format("Do [of] MMMM YYYY [@] h:mm:ss A");
};

/**
 * Formats a given time in milliseconds into a Discord-readable string.
 *
 * @param {number} ms - The time in milliseconds to be formatted.
 * @param {DiscordTimestampType} [type] - The type of timestamp to fetch.
 * @return {string} A human-readable string representation of the time. */
const DiscordTimestamp = (ms, type = "Average") => {
    let seconds = ms / 1000;
    let time = "";

    switch (type) {
        case "Minimal":
            time = `<t:${seconds}:d> <t:${seconds}:t>`;
            break;

        case "Average":
            time = `<t:${seconds}:f>`;
            break;

        case "Long":
            time = `<t:${seconds}:F>`;
            break;
    }

    return time;
};

/**
 * Formats a given time in milliseconds into a Discord-readable string,
 * displaying the time since the provided timestamp.
 *
 * @param {number} ms - The time in milliseconds to be formatted.
 * @return {string} A human-readable string representation of the time. */
const DiscordTimestampAgo = (ms) => {
    let seconds = ms / 1000;

    return `<t:${seconds}:R>`;
};

export {
    Sleep,
    parseTime,
    countDown,
    countUp,
    FooterText,
    CurrentFormattedTime,
    DiscordTimestamp,
    DiscordTimestampAgo,
};
