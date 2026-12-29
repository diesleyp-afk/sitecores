export type ResolvedVideoSource =
  | { kind: 'empty' }
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'direct'; src: string };

const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function resolveStructureVideo(rawUrl: string): ResolvedVideoSource {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { kind: 'empty' };
  }

  try {
    const parsed = new URL(trimmed, 'https://example.com');
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        const videoId = parsed.pathname.split('/')[2] ?? '';
        if (YOUTUBE_ID_PATTERN.test(videoId)) {
          return {
            kind: 'youtube',
            embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
          };
        }
      }

      const watchId = parsed.searchParams.get('v') ?? '';
      if (YOUTUBE_ID_PATTERN.test(watchId)) {
        return {
          kind: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${watchId}`,
        };
      }

      if (parsed.pathname.startsWith('/shorts/')) {
        const shortsId = parsed.pathname.split('/')[2] ?? '';
        if (YOUTUBE_ID_PATTERN.test(shortsId)) {
          return {
            kind: 'youtube',
            embedUrl: `https://www.youtube-nocookie.com/embed/${shortsId}`,
          };
        }
      }
    }

    if (host === 'youtu.be') {
      const shortId = parsed.pathname.replace(/^\//, '').split('/')[0] ?? '';
      if (YOUTUBE_ID_PATTERN.test(shortId)) {
        return {
          kind: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${shortId}`,
        };
      }
    }
  } catch {
    // Relative paths are checked below before returning as direct video sources
  }

  if (/^(javascript|data|vbscript):/i.test(trimmed)) {
    return { kind: 'empty' };
  }

  const isSafeRelative = trimmed.startsWith('./') || trimmed.startsWith('/');
  const isSafeHttp = /^https?:\/\//i.test(trimmed);
  if (!isSafeRelative && !isSafeHttp) {
    return { kind: 'empty' };
  }

  return { kind: 'direct', src: trimmed };
}
