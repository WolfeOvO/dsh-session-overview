/**
 * Host loader entry for the browser-only session-overview plugin.
 *
 * All behavior lives in ./client.js; the host half exists only so the Loader
 * has a row whose package can declare a `dsh.client` browser half.
 */
export function apply() {}
