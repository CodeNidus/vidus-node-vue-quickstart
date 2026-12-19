// Empty values count as "not set", so a blank line in .env keeps the default.
const env = (name) => (process.env[name] ? process.env[name] : undefined)

module.exports = {
    port: process.env.PORT || 3000,
    vidus: {
        app_id: process.env.VIDUS_APP_ID,
        app_secret: process.env.VIDUS_APP_SECRET,
        // Optional: where the Vidus API runs. Leave all three unset to use the
        // hosted API (https://api.vidus.app:443). vidus-node fills the defaults.
        api: {
            protocol: env('VIDUS_API_PROTOCOL'),
            host: env('VIDUS_API_HOST'),
            port: env('VIDUS_API_PORT') ? Number(env('VIDUS_API_PORT')) : undefined,
        },
    }
}
