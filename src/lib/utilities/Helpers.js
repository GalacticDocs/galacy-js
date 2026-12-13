import moment from "moment";

/**
 * Returns the full name of the month for a given date.
 *
 * @param {number | Date} date - The date from which to retrieve the month.
 * @returns {string} The full name of the month (e.g. January, February, etc.). */
const getMonth = (date) => {
    return moment(date).format("MMMM");
};

/**
 * Converts a promise-like value into a real promise.
 *
 * @param {() => void} value - The promise-like value to convert.
 * @example
 * ```javascript
 * toPromise(async () => {
 *      // awaitable code to run with as a promise...
 *  });
 * ```
 *
 * @returns A promise that resolves with the value. */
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
 * @template {unknown} T
 * @param {T[]} array - The array to paginate items from.
 * @param {number} page - The page to display.
 * @param {number} perPage - Items to display per page.
 * @returns {import("../../interfaces").IPaginator<T>} */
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
 * Transforms a permission string into a human-readable string.
 * @param {import("discord.js").PermissionsString} permission
 * @returns {string} */
const permissionSpaces = (permission) =>
    permission.replace(/([a-z])([A-Z])/g, "$1 $2");

/**
 * Shuffles the letters of the provided word(s).
 * @param {string | string[]} str - The word(s) to shuffle.
 * @returns {string | string[]} The shuffled word(s). */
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
 * Reverse the provided string.
 * @param {string | string[]} str - The word(s) to reverse.
 * @returns {string | string[]} The reversed word(s). */
const reverseString = (str) => {
    if (Array.isArray(str)) {
        return str.map((s) => reverseString(s));
    }

    return str
        .split("")
        .reverse()
        .join("");
};

export {
    getMonth,
    toPromise,
    ParseSize,
    Paginate,
    permissionSpaces,
    shuffleLetters,
    reverseString,
};
