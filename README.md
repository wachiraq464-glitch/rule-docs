# Rule Docs

A static Thai-language reference page for server rules, moderation outcomes, privacy guidance, and frequently asked questions.

## Runtime

- HTML, CSS, and browser-native JavaScript
- No package manager or build step
- No backend or external API dependency

## Run locally

Open `index.html` in a browser, or serve the repository with a local static HTTP server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Navigation between the home, rules, penalties, privacy, and FAQ sections
- Keyword-based search over the documented topics
- Thai-language content
- Keyboard-visible focus and responsive navigation

## Important limitations

The search is a small client-side keyword lookup, not an AI assistant and not a general search engine. The policy text is static and must be reviewed by the server administrators before publication. The privacy section is informational and does not replace a legally reviewed privacy notice.

## Deployment

The site can be hosted by any static web host. No environment variables or secrets are required.
