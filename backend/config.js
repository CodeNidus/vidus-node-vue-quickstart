// APP_ENV selects which Vidus API the backend calls:
//   production (default, also when unset)  the hosted API, https://api.vidus.app
//   local                                   a Vidus API on this machine, http://localhost:5000
// VIDUS_API_PROTOCOL, VIDUS_API_HOST and VIDUS_API_PORT override either choice.
const ENVIRONMENTS = ['local', 'production']
const appEnv = process.env.APP_ENV || 'production'

if (!ENVIRONMENTS.includes(appEnv)) {
    throw new Error(`APP_ENV must be one of ${ENVIRONMENTS.join(' | ')} (got "${appEnv}").`)
}

// Empty values count as "not set", so a blank line in .env keeps the default.
const env = (name) => (process.env[name] ? process.env[name] : undefined)

// Unset values are filled in by vidus-node (https, api.vidus.app, 443).
const defaults = appEnv === 'local' ? { protocol: 'http', host: 'localhost', port: 5000 } : {}

module.exports = {
    env: appEnv,
    port: process.env.PORT || 3000,
    vidus: {
        app_id: process.env.VIDUS_APP_ID,
        app_secret: process.env.VIDUS_APP_SECRET,
        api: {
            protocol: env('VIDUS_API_PROTOCOL') || defaults.protocol,
            host: env('VIDUS_API_HOST') || defaults.host,
            port: env('VIDUS_API_PORT') ? Number(env('VIDUS_API_PORT')) : defaults.port,
        },
    }
}
