const flr = Math.floor;
const Timestamps = {
    MILLISECOND: 1,
    SECOND: 1000,
    MINUTE: flr(60 * 1000),
    HOUR: flr(60 * 1000 * 60),
    DAY: flr(60 * 1000 * 60 * 24),
};

export { Timestamps };