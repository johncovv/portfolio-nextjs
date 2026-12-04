// Kept encoded so the address never appears in the HTML that scrapers harvest.
const ENCODED = 'Y29udGFjdEBqb2huY292di5kZXY=';

export const decodeEmail = () => atob(ENCODED);
