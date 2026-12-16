# Store Listing — 焗米一鍵上架 Jumi Publish

Last Updated: 2026-12-16

## Listing
- Name: 焗米一鍵上架 Jumi Publish
- Summary: Grab the HTML game from any AI chat page and publish it to the Jumi player factory in one click.
- Description: When an AI assistant generates a single-file HTML game for you, this extension finds the code block on the page, shows a preview, and submits it to the Jumi player factory (jumi-games.pages.dev) for review with one click. Your nickname and optional author key are stored only in your browser. Submissions enter a human review queue; approved games get a public page with your author credit.
- Category: Developer Tools / Games
- Language: zh-Hant + English summary

## Permissions Justification
- `activeTab`: Read the current tab only when the user clicks the extension icon, to find the generated HTML game code on that page. No background access to any page.
- `scripting`: Inject the code-extraction function into the active tab after the user's click.
- `storage`: Remember the author's nickname and optional author key locally in the browser.
- `host_permissions https://jumi-games.pages.dev/*`: Submit the game and check review status on the Jumi site only. No other hosts.

## Privacy & Data Use
- Collects: game HTML, title, author nickname, optional author key — sent only to jumi-games.pages.dev when the user clicks Publish.
- Stored locally: nickname, author key (chrome.storage.local). Never sent anywhere else.
- No analytics, no tracking, no remote code. Privacy policy: https://jumi-games.pages.dev/privacy/

## Assets Needed
- Icons 16/48/128: done (icons/)
- Screenshot 1280×800 or 640×400: TODO before submission
- Promo tile: optional

## Publishing Status
- Chrome Web Store: BLOCKED on one-time US$5 developer fee (free-only policy, not paid).
- Edge Add-ons: free, ready to submit same ZIP via Partner Center.
- Firefox AMO: free, manifest has gecko id, ready to submit for signing.

## Version History
- 0.1.0 (2026-12-16): First version. Extract, preview, publish, claim token, status check.
