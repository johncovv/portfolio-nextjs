// Kept encoded so the address never appears in the HTML that scrapers harvest.
const ENCODED = 'bWFpbEBqb25hdGhhc29saXZlaXJhLmNvbS5icg==';

export const decodeEmail = () => atob(ENCODED);
