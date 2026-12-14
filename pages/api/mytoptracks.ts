import { NextApiRequest, NextApiResponse } from 'next';
import { getTopTracks } from '../../lib/spotify';

interface ISpotifyURL {
  spotify : string;
}
interface ISpotifyAlbumURL{
  url : string;
}
interface ISpotifyAlbum{
  images: ISpotifyAlbumURL[],
  name: string;
}
interface ISpotifyArtists{
  name: string;
}
interface ITrack  {
  artists : ISpotifyArtists[],
  external_urls: ISpotifyURL,
  name: string,
  album: ISpotifyAlbum
}

export default async function myTopTracks(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
    return res.status(503).json({ error: 'Spotify is not configured' });
  }

  try {
    const response = await getTopTracks();
    if (!response.ok) {
      return res.status(502).json({ error: 'Spotify is unavailable' });
    }
    const { items } = await response.json();
    if (!Array.isArray(items)) {
      return res.status(502).json({ error: 'Spotify is unavailable' });
    }
    const tracks = items.slice(0, 10).map((track: ITrack) => ({
      artist: track.artists.map((artist) => artist.name).join(', '),
      songUrl: track.external_urls.spotify,
      title: track.name,
      art: track.album.images[1]?.url ?? track.album.images[0]?.url,
      album: track.album.name
    }));
    return res.status(200).json({ tracks });
  } catch {
    return res.status(502).json({ error: 'Spotify is unavailable' });
  }
}
