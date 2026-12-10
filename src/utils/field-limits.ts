/*
 * The longest text each kind of free-text field takes. Input sets them as `maxlength`, and a server that reads the
 * same fields checks the same numbers, so the browser never sends what the server would refuse.
 */

/** The longest email address the email standard allows (RFC 5321): 64 before the at sign, 255 after, 254 in all. */
export const EMAIL_LENGTH = 254;

/** The longest password the login takes; hashing a longer one would only cost the server time. */
export const PASSWORD_LENGTH = 128;

/** The longest web address a field takes, as browsers and servers commonly keep them. */
export const ADDRESS_LENGTH = 2000;

/** The longest search a field takes. */
export const SEARCH_LENGTH = 500;
