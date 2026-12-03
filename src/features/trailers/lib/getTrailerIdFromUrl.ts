export function getTrailerIdFromUrl(url: string) {
  if (url === null) {
    return url;
  }
  const youtubeVideoUrl =
    /^https?:\/\/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^&#\s]+&)*v=|shorts\/|embed\/))[A-Za-z0-9_-]{11}(?:[?&#][^\s]*)?$/;

  const isYT = youtubeVideoUrl.test(url);
  if (!isYT) {
    throw Error("Provided url is not youtube`s one");
  }
  const trailerUrlApi = new URL(url);
  const trailerId = trailerUrlApi.pathname?.slice(
    1,
    trailerUrlApi.pathname.length,
  );
  return trailerId;
}
