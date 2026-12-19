// VUE_APP_ENV selects which Vidus services this app talks to:
//   production (default)  the hosted services; the SDK defaults are used.
//   local                 services running on this machine (docker compose).
// Set it in .env.local (ignored by git) and restart `npm run serve`.
const isLocal = process.env.VUE_APP_ENV === "local";

// Passed to VidusCreator as `configs`. Empty means "use the SDK defaults".
const vidus = isLocal
  ? {
      webrtc_url: process.env.VUE_APP_LOCAL_API_URL || "http://localhost:5000",
      webrtc_connection:
        process.env.VUE_APP_LOCAL_API_CONNECTION || "localhost:5000",
      peer_host: process.env.VUE_APP_LOCAL_PEER_HOST || "localhost",
      peer_port: process.env.VUE_APP_LOCAL_PEER_PORT || "9000",
      peer_secure: "false",
      // Only when you use your own storage bucket for custom emojis and icons.
      ...(process.env.VUE_APP_LOCAL_BUCKET_NAME && {
        aws: { bucket_name: process.env.VUE_APP_LOCAL_BUCKET_NAME },
      }),
    }
  : {};

export default {
  env: isLocal ? "local" : "production",
  base_url: process.env.VUE_APP_API_BASE_URL,
  token: {
    endpoint: process.env.VUE_APP_API_TOKEN_ENDPOINT,
  },
  vidus,
};
