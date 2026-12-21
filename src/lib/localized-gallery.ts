// Localized galleries open the original via image.src. Only currentSrc
// should use the small variant shared with English product thumbnails.
export function localizedGallery(markup: string, route: string): string {
  if (!/^\/products\/jmz-[a-z0-9]+$/.test(route)) return markup;

  const hero = markup.match(/<img\b[^>]*\ssrc="([^"]+)"/)?.[1];
  return markup.replace(/<img\b[^>]*>/g, (tag) => {
    if (!tag.includes('sizes="100px"') || /\ssrcset=/i.test(tag)) return tag;
    const src = tag.match(/\ssrc="(\/products\/[\w-]+\/[\w.-]+\.(?:webp|png|jpe?g))"/)?.[1];
    if (!src || src === hero) return tag;
    const thumbnail = '/_next/image?url=' + encodeURIComponent(src) + '&amp;w=256&amp;q=75';
    return tag.replace(' src=', ' srcset="' + thumbnail + ' 256w" src=');
  });
}
