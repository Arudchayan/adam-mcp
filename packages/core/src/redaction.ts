const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
// Remove URL authority credentials before email redaction can partially mask them.
// Covers any scheme with "//", web schemes that WHATWG parsers accept with fewer
// slashes or with backslashes, and scheme-relative "//user:pass@host" references.
const URL_USERINFO =
  /((?:\b[a-z][a-z0-9+.-]*:[\\/]{2}|\b(?:https?|wss?|ftp):[\\/]*|(?<![\w:/\\])[\\/]{2}))[^\s/\\?#<>"]*@/gi;
const TOKENISH_QUERY =
  /([?&#;](?:token|access_token|session|sid|phpsessid|iliassessid|jsessionid|jwt|php?sessid|otp|totp|recovery_code|eduid|aai)=)[^\s&#;"']+/gi;
const COOKIE_HEADER = /((?:set-)?cookie\s*[:=]\s*)[^\r\n]*/gi;
const AUTH_HEADER = /((?:proxy-)?(?:authorization|authenticate)\s*[:=]\s*)[^\r\n]+/gi;
const SENSITIVE_ASSIGNMENT = /((?:jsessionid|otp|totp|recovery[_-]?code|eduid|aai)\s*[:=]\s*)[^\s;?&#"']+/gi;
const PHPSESSID = /phpsessid\s*[:=]\s*[^\s;]+/gi;
/** Bare ILIAS session cookie assignment (not only Cookie: header lines). */
const ILIASSESSID = /iliassessid\s*[:=]\s*[^\s;]+/gi;
const SHIBSESSION = /_shibsession_[A-Za-z0-9_-]+\s*=\s*[^\s;]+/g;
const SAML_PARAM = /((?:samlrequest|samlresponse|samlart|relaystate)\s*[:=]\s*)[^\s;&"']+/gi;
const PASSWORD_PARAM = /((?:password|passwd|passwort|api[_-]?key)\s*[:=]\s*)[^\s;&"']+/gi;
// Bare "secret" requires "=" — "Secret: ..." is a plausible course/document title (security review).
const SECRET_ASSIGN = /((?:secret)\s*=\s*)[^\s;&"']+/gi;
// Preserve human titles such as "Secret: The Hidden Garden"; cover single-token assignments.
const SECRET_COLON = /\b(secret\s*:\s*)[^\s;&"']+(?=\s*(?:$|[;\r\n]))/g;
const MATRICULATION = /\b(matrikel(?:nummer)?\s*[:=]?\s*\d{5,10})\b/gi;

export function redactText(value: string): string {
  return value
    .replace(URL_USERINFO, "$1")
    .replace(EMAIL, "[redacted-email]")
    .replace(AUTH_HEADER, "$1[redacted]")
    .replace(SENSITIVE_ASSIGNMENT, "$1[redacted]")
    .replace(PHPSESSID, "PHPSESSID=[redacted]")
    .replace(ILIASSESSID, "ILIASSESSID=[redacted]")
    .replace(SHIBSESSION, "_shibsession_=[redacted]")
    .replace(SAML_PARAM, "$1[redacted]")
    .replace(PASSWORD_PARAM, "$1[redacted]")
    .replace(SECRET_ASSIGN, "$1[redacted]")
    .replace(SECRET_COLON, "$1[redacted]")
    .replace(MATRICULATION, "[redacted-matriculation]")
    .replace(TOKENISH_QUERY, "$1[redacted]")
    .replace(COOKIE_HEADER, "$1[redacted]");
}

export function redactUrl(value: string): string {
  try {
    const url = new URL(value);
    url.username = "";
    url.password = "";
    for (const key of [...url.searchParams.keys()]) {
      if (
        /token|session|sid|jwt|cookie|phpsessid|iliassessid|saml|relaystate|shib|password|api[_-]?key|secret|otp|recovery[_-]?code|eduid|aai/i.test(
          key,
        )
      ) {
        url.searchParams.set(key, "[redacted]");
      }
    }
    return redactText(url.toString());
  } catch {
    return redactText(value);
  }
}
