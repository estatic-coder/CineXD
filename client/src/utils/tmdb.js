/**
 * Rewrites a TMDB image URL to go through the local Vite proxy,
 * avoiding hotlink blocking when running on localhost.
 * e.g. https://image.tmdb.org/t/p/w500/abc.jpg → /tmdb-img/t/p/w500/abc.jpg
 */
export function tmdbImg(url) {
  if (!url) return null;
  if (url.startsWith('https://image.tmdb.org')) {
    return url.replace('https://image.tmdb.org', '/tmdb-img');
  }
  return url;
}
