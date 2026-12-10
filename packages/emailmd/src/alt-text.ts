/**
 * Alt text that says nothing about the image. Screen readers announce it and
 * blocked-image clients show it in place of the image, so a file name or a
 * bare "image" leaves the reader with no idea what they are missing.
 */

/** Words that only restate that the element is an image. */
export const GENERIC_ALT_WORDS = ['image', 'picture', 'photo', 'graphic', 'img'];

/** Image file extensions that show up when alt text is left as the upload's name. */
const FILENAME_RE = /\.(png|jpe?g|gif|webp)$/;

/** True when the alt text is only a generic word like "image" or "photo". */
export function isGenericAlt(alt: string): boolean {
  return GENERIC_ALT_WORDS.includes(alt.trim().toLowerCase());
}

/** True when the alt text is a file name, e.g. `IMG_1234.png`. */
export function isFilenameLike(alt: string): boolean {
  return FILENAME_RE.test(alt.trim());
}
