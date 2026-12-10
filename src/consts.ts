/*
 * Values every Tangerina site shares. A value that differs by site (its name, description, addresses of the other
 * sites, legal pages) is a property of the component that needs it, never a constant here.
 */

/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-US";
/** Cookie that keeps the visitor's color theme. Absent means the system theme. */
export const THEME_COOKIE = "theme";
/** Domain the theme cookie is shared across, so the company site, Help and Account keep one choice. */
export const THEME_COOKIE_DOMAIN = "tangerina.io";
/** Support address for questions, bug reports and licenses. */
export const SUPPORT_EMAIL = "support@tangerina.io";
/** Tangerina on GitHub. */
export const GITHUB_URL = "https://github.com/tangerina-io";
/** Tangerina on LinkedIn. */
export const LINKEDIN_URL = "https://www.linkedin.com/company/tangerina-io";
/** Tangerina on Instagram. */
export const INSTAGRAM_URL = "https://www.instagram.com/tangerina.io";
/** Tangerina on YouTube. */
export const YOUTUBE_URL = "https://www.youtube.com/@tangerina-io";
