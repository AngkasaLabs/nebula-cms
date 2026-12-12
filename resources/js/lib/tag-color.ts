/**
 * Fallback color for tags without an explicit color. The `tags.color` column
 * is nullable, so the UI must never assume a value is present.
 */
export const DEFAULT_TAG_COLOR = '#64748b';

/**
 * Returns black or white text depending on the brightness of the given
 * hexadecimal background color. Missing or malformed colors fall back to
 * white so nullable tag colors never crash the page.
 */
export function getContrastColor(hexColor?: string | null): string {
    const color = (hexColor ?? '').trim().replace(/^#/, '');

    if (!/^[0-9a-f]{6}$/i.test(color)) {
        return '#FFFFFF';
    }

    const r = parseInt(color.slice(0, 2), 16);
    const g = parseInt(color.slice(2, 4), 16);
    const b = parseInt(color.slice(4, 6), 16);

    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 128 ? '#000000' : '#FFFFFF';
}
