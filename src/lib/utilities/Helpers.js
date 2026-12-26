import moment from "moment";

/**
 * Returns the full name of the month for a given date.
 *
 * @param {number | Date} date - The date from which to retrieve the month.
 * @returns {string} The full name of the month (e.g. "January", "February", etc.).
 * @example
 * getMonth(new Date(2024, 0)); // "January"
 * getMonth(2024, 0); // "January"
 */
const getMonth = (date) => {
    return moment(date).format("MMMM");
};

/**
 * Converts a value into a Promise, resolving it directly.
 *
 * @param {any} value - The value to resolve. This can be a primitive, object, or function.
 * @returns {Promise<any>} A Promise that resolves with the input value.
 * @example
 * toPromise("Hello").then(console.log); // "Hello"
 * toPromise(() => "Hello").then(console.log); // "Hello"
 *
 * await toPromise(() => {
 *      // code to execute
 * });
 */
const toPromise = async (value) => new Promise((resolve) => resolve(value));

/**
 * Formats a byte count into a human-readable size string using either binary (IEC) or decimal (SI) units.
 *
 * Values with an absolute magnitude smaller than the chosen threshold (`1024` or `1000`) are returned
 * unrounded as `"<bytes> B"`. Larger values are scaled down until the rounded magnitude is below the
 * threshold or the largest supported unit (`YiB` or `YB`) is reached.
 *
 * @param {number} bytes - The size in bytes to format. Negative values are supported.
 * @param {boolean} si - When `true`, uses decimal SI units (`1000` threshold; `kB`, `MB`, `GB`, etc.).
 * When `false`, uses binary IEC units (`1024` threshold; `KiB`, `MiB`, `GiB`, etc.). Defaults to `false`.
 * @param {number} decimals - The number of decimal places to include in the scaled output. Defaults to `1`.
 * @returns A formatted size string with a space between the numeric value and the unit (e.g., `"1.5 MiB"` or `"500 B"`).
 *
 * @example
 * ParseSize(512); // "512 B"
 * ParseSize(1536); // "1.5 KiB"
 * ParseSize(1500, true, 2); // "1.50 kB"
 */
const ParseSize = (bytes, si = false, decimals = 1) => {
    const thresh = si ? 1000 : 1024;
    if (Math.abs(bytes) < thresh) {
        return bytes + " B";
    }

    const units = si
        ? ["kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
        : ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
    let u = -1;
    const r = 10 ** decimals;

    do {
        bytes /= thresh;
        ++u;
    } while (
        Math.round(Math.abs(bytes) * r) / r >= thresh &&
        u < units.length - 1
    );

    return `${bytes.toFixed(decimals)} ${units[u]}`;
};

/**
 * Paginates an array of items.
 *
 * @template {unknown} T
 * @param {T[]} array - The array to paginate.
 * @param {number} [page=1] - The page number to display (1-indexed).
 * @param {number} [perPage=10] - The number of items per page.
 * @returns {import("../../interfaces").IPaginator<T>} An object containing paginated data.
 * @example
 * Paginate([1,2,3,4,5], 1, 2); // { current: [1,2], amount: 2, display: "1/5" }
 * Paginate(
 *      ctx.guild.members.filter((m) => m.permissions.has("KickMembers")).toJSON(),
 *      1,
 *      3
 * ); // { current: [GuildMember, GuildMember, GuildMember], amount: 15, display: "1/5" }
 */
const Paginate = (array, page = 1, perPage = 10) => {
    const duplicate = array.slice();
    const start = (page - 1) * perPage;
    const p =
        duplicate.length > perPage
            ? duplicate.slice(start, start + perPage)
            : duplicate;

    return {
        current: p,
        amount: p.length,
        display: `${page}/${p.length}`,
    };
};

/**
 * Transforms a Discord permission string (e.g. "SendMessage") into a human-readable format (e.g. "Send Message").
 *
 * @param {import("discord.js").PermissionsString} permission - A Discord permission string.
 * @returns {string} The human-readable version of the permission.
 * @example
 * permissionSpaces("SendMessage"); // "Send Message"
 */
const permissionSpaces = (permission) =>
    permission.replace(/([a-z])([A-Z])/g, "$1 $2");

/**
 * Shuffles the letters of a string or array of strings.
 *
 * @param {string | string[]} str - The string(s) to shuffle.
 * @returns {string | string[]} The shuffled string(s).
 * @example
 * shuffleLetters("hello"); // "ehllo" (randomized)
 * shuffleLetters(["hello", "world"]); // ["ehllo", "dlrow"] (randomized)
 */
const shuffleLetters = (str) => {
    if (Array.isArray(str)) {
        return str.map((s) => shuffleLetters(s));
    }

    return str
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");
};

/**
 * Reverses a string or array of strings.
 *
 * @param {string | string[]} str - The string(s) to reverse.
 * @returns {string | string[]} The reversed string(s).
 * @example
 * reverseString("hello"); // "olleh"
 * reverseString(["hello", "world"]); // ["olleh", "dlrow"]
 */
const reverseString = (str) => {
    if (Array.isArray(str)) {
        return str.map((s) => reverseString(s));
    }

    return str.split("").reverse().join("");
};

/**
 * Checks whether a string contains at least one ASCII digit.
 * @param {string} value
 */
const hasNumber = (value) => typeof value === "string" && /\d/.test(value);

/** 
 * Checks whether the specified GuildMember has a global name set yet.
 * @param {GuildMember} m - The GuildMember to verify.
 */
const hasGlobalName = (m) => Boolean(m.user?.globalName);

export {
    getMonth,
    toPromise,
    ParseSize,
    Paginate,
    permissionSpaces,
    shuffleLetters,
    reverseString,
    hasNumber,
    hasGlobalName,
};
