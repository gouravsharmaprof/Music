export async function searchYoutubeTrack(song) {
  const youtubeApiKey = import.meta.env.VITE_YOUTUBE_API_KEY
  if (!youtubeApiKey) {
    return {
      ...song,
      videoId: "",
      url: "",
    }
  }

  const query = encodeURIComponent(`${song.title} ${song.artist}`)
  const endpoint = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&videoEmbeddable=true&q=${query}&key=${youtubeApiKey}`

  const response = await fetch(endpoint)
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const msg =
      data?.error?.message ??
      data?.error?.errors?.[0]?.reason ??
      `YouTube search failed (${response.status})`
    throw new Error(msg)
  }

  if (data?.error) {
    throw new Error(data.error.message ?? "YouTube API error")
  }

  const topResult = data?.items?.[0]
  const videoId = topResult?.id?.videoId ?? ""

  return {
    ...song,
    videoId,
    url: videoId ? `https://www.youtube.com/watch?v=${videoId}` : "",
  }
}

export async function resolvePlaylistWithYoutube(songs) {
  const resolved = await Promise.all(songs.map((song) => searchYoutubeTrack(song)))
  return resolved
}
