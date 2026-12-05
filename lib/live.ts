// Configure NEXT_PUBLIC_YOUTUBE_LIVE_URL with a YouTube live URL or embed URL.
// The channel ID fallback can be used for continuous channel live streams.
const configuredUrl = process.env.NEXT_PUBLIC_YOUTUBE_LIVE_URL?.trim();
const channelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID?.trim();

export const LIVE_EMBED_URL = configuredUrl
  ? (configuredUrl.includes("/embed/")
      ? configuredUrl
      : configuredUrl.includes("youtube.com/watch")
        ? configuredUrl.replace("youtube.com/watch?v=", "youtube.com/embed/")
        : configuredUrl)
  : channelId && channelId !== "REPLACE_WITH_YOUR_YOUTUBE_CHANNEL_ID"
    ? `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(channelId)}`
    : "";

export const LIVE_CONFIGURED = Boolean(LIVE_EMBED_URL);
