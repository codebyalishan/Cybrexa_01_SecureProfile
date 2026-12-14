# Security Policy

## Scope

This is a static, client-only portfolio site (HTML/CSS/JS). There is no
backend, no database, and no server-side processing — which removes entire
classes of risk (SQL injection, server-side auth bypass, etc.) by design.
The notes below cover what *is* relevant for a static front end.

## XSS Prevention

The only user-supplied input on this site is the contact form
(`contact.html`). It is handled defensively:

- User input is **never** written into the DOM with `innerHTML`,
  `outerHTML`, or `document.write`. The single place input is echoed back
  (the confirmation message) uses `textContent`, which the browser always
  treats as plain text — so a value like `<script>alert(1)</script>` is
  displayed literally, never parsed or executed.
- Values passed into the `mailto:` link are escaped with
  `encodeURIComponent` before being concatenated into the URL, preventing
  header/parameter injection.
- All form fields are validated client-side (length and format checks) in
  `script.js` before submission proceeds.
- There are no `eval()`, `Function()`, or dynamically constructed inline
  event handlers anywhere in the codebase.

See the comments directly above the form-submission handler in
`script.js` for the implementation.

## Other Practices

- **No inline scripts or styles** beyond what's needed for SVG markup —
  keeps the codebase compatible with a strict Content-Security-Policy if
  one is added later.
- **External links** (LinkedIn, etc.) use `rel="noopener noreferrer"` to
  prevent tab-napping via `window.opener`.
- **No secrets in the repo.** There are no API keys, tokens, or
  credentials anywhere in this codebase — the contact form is a `mailto:`
  handoff, not a service integration.
- **Dependencies:** none. No npm packages, no CDN-hosted JS libraries —
  only self-hosted Google Fonts, which removes third-party supply-chain
  risk from the page's executable code.

## Reporting an Issue

This is a personal/learning project, but if you spot a real issue, open a
GitHub issue on this repository describing the problem and, if possible,
how to reproduce it.
