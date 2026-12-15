# Changelog

## [Unreleased]

### Fixed
- Remember analytics acceptance and rejection in a first-party preference cookie as well as local storage; share the choice between interior360.pl and www, and preserve the original 180-day expiry when migrating existing choices.
- Match Zencal booking links to the selected Polish or English website language, including navigation, contact buttons and legacy consultation routes.

## [2.0.2] - 2026-10-21

### Changed
- Use “the PM” instead of a personal name in access-code instructions, sign-in errors and renewal reminders.
- Requires updating the separate Google Apps Script deployment; the public wrapper remains paused.

## [2.0.1] - 2026-10-21

### Changed
- Remember an approved member session for up to 90 days instead of 7 days. Membership remains valid until blocked or removed.
- Explain before and after sign-in that a new code must be requested from Marcin on WhatsApp after 90 days, with an explicit expired-session message on return.
- Use a bounded daily expiry timer to avoid browser timeout overflow for long sessions.

### Deployment
- Requires replacing Code.gs with 2.0.1 and updating the Google deployment. The public wrapper remains paused pending private-access verification.

## [2.0.0] - 2026-10-21

### Breaking changes
- Directory reads and submissions now require a valid member session token. Anonymous getDirectory and submitEntry calls are rejected.
- Add a private Members tab with Phone, Name and Status columns; one unique number per person.

### Added
- Owner-only spreadsheet menu to generate one-use 8-digit codes, valid for 30 minutes and up to five attempts, with a prefilled WhatsApp link. The owner sends messages manually.
- Phone-and-code sign-in, sign-out and server-validated sessions lasting up to 7 days. Blocking or removing a member prevents further reads and submissions; open pages periodically recheck access.
- Hashed code and session storage, server-side expiry, old-code invalidation and protection of owner administration functions.
- Private-group copy and privacy information. No email delivery, WhatsApp API or paid messaging integration.

### Migration and verification
- GitHub Pages is paused with membersOnlyReady=false until the owner deploys Code.gs 2.0.0, runs setup, tests private access, and retires every old anonymous deployment. This pause alone does not secure old Google URLs.
- Existing contact/review data and moderation columns are preserved. Crew finder navigation remains removed; the search section remains.
- Local automated tests cover authorization, expiry, replay, wrong-code attempts, owner-only actions, revocation and existing directory rules. Actual Apps Script authorization, owner menu and mobile browser operation require live owner verification.

## [1.5.2] - 2026-10-21

### Changed
- Remove the redundant Crew finder header link from the static page and Apps Script source; retain the search section.
- Document the transition to a members-only directory and the need to disable all existing anonymous Apps Script deployments.

### Deployment limits
- GitHub Pages publication cannot update the separately deployed Google app. The owner must update that deployment to apply its header change.
- No member authentication has been added. Existing public deployments remain public until archived or restricted by the owner.

## [1.5.1] - 2026-10-21

### Fixed
- Load the public app in a credentialless iframe where supported to avoid Google multi-account session conflicts.
- Use the verified company-domain deployment route, with no changes to spreadsheet permissions.
- Keep a direct-open link visible when embedded loading fails.

### Verification limits
- The affected user session cannot be reproduced in the test browser. Recheck there after publication.


## [1.5.0] - 2026-10-21

### Added
- Connected GitHub Pages to the supplied company Apps Script web-app deployment.
- Updated privacy and review terms for Google-backed submissions, private storage, public approved records and manual moderation.
- Documented operational retention and live verification steps.

### Deployment
- Google serves the existing 1.4.2 application source; this release connects the public entry point and updates its legal pages.
- AI remains disabled. Live form-write and moderation verification is separate from successful page delivery.


## [1.4.2] - 2026-10-21

### Changed
- Removed the AI assistant panel and restored the standard name, service and problem search.
- Disabled the AI server entry point regardless of prior configuration; this source cannot make paid AI requests.
- Published the approved copy: Find the help that’s right for you. Local contacts in Sicily. Community reviews to help you choose.
- Added a one-time setup function that verifies existing database headers and connects the bound spreadsheet without putting its ID in public source.
- Preserved the single Add a contact button, manual filters and star reviews.


## [1.4.1] - 2026-10-21

### Changed
- Kept a single Add a contact button in the header, removing repeated calls to action.
- Replaced the generic search field and keyword-helper panel with a prominent AI assistant panel and plain-language instructions.
- Clearly marked the disconnected assistant and disabled paid requests; manual service, category and town browsing stays available.
- Preserved the optional AI activation gates and existing rating and review features.


## [1.4.0] - 2026-10-21

### Added
- Problem-based Crew finder with 22 categories and 115 home and local services.
- Multiple services per contact, grouped selections and English/Polish/Italian search keywords.
- Prominent Add a contact and per-profile Leave a review actions, preserving 1–5 stars.
- Sorting by name, highest rating or review count, with positive/neutral/negative review counts on profiles.
- Local independent car rental declarations; no rental chains.
- A request helper with clearly labelled keyword suggestions and optional server-side OpenAI service classification.
- AI is disabled unless privately configured, privacy-reviewed and explicitly enabled, with a global daily request cap.
- A shared taxonomy source and synchronisation script, with compatibility for previous single-trade records.

### Availability
- The public site remains a preview. Google submissions and AI are not activated by this release.


## [1.3.0] - 2026-10-21

### Added
- Accessible 1–5 star selection in the review form, replacing the numeric dropdown.
- Keyboard and touch controls, required selection and cumulative star highlighting.
- The selected value uses the existing rating field and server validation. Google backend remains disconnected.

## [1.2.2] - 2026-10-21

### Fixed
- Set the renovation-help heading explicitly to bold black for legibility on its light background, including the future Apps Script interface.

## [1.2.1] - 2026-10-21

### Changed
- Simplified the portal to a neutral white, charcoal and grey presentation.
- Used the original logo wordmark in the header and removed the large repeated logo.
- Replaced campaign slogans and prominent colour accents with a compact directory introduction.
- Applied the same presentation to the future Apps Script interface and legal pages.
- Backend availability is unchanged; submissions remain in preview mode.

## [1.2.0] - 2026-10-21

### Changed
- Rebranded the public portal as SicilyCrew, using the approved red logo with a fine yellow outline.
- Redesigned navigation, hero, search, cards, forms and mobile layouts around the red/yellow identity.
- The root page now opens the directory directly; existing directory and legal URLs are preserved.
- Updated legal-page styling and product naming, retaining Interior360 sp. z o.o. as the operator and its separate service offer.
- Included the rebranded interface in the Apps Script source for a future deployment.

### Availability
- Google backend remains disconnected. This release changes presentation and branding, not submission availability.

## [1.1.1] - 2026-10-21

### Added
- Original English Terms & reviews, current-preview Privacy & cookies, and Report a problem pages.
- Direct reporting email and legal links in site footers and form notices.
- Clear statements that reviews are not verified, moderation is independent of payment and public data is not automatically free to reuse.

### Availability
- Privacy wording covers the current preview. A full Google-backend privacy/data-flow review and confirmed business identification details are required before submissions open.

## [1.1.0] - 2026-10-21

### Added
- Floating WhatsApp contact for Interior360, with a compact mobile icon. Hidden when a form dialog opens.
- Town selection from an initial list of Sicilian towns in the profile form and search filter.
- Backend validation rejecting unlisted towns in new profile submissions.

### Changed
- Replaced the Chiusa Sclafani area heading with Sicily.
- Included the same interface changes in the Google Apps Script source for later deployment.

### Availability
- The town list is an initial selection, not a complete list of Sicilian municipalities. It can be expanded in the source.
- The directory remains a preview until Google Apps Script is deployed. Advertising blocks are deferred.

## [1.0.1] - 2026-10-21

### Changed
- Added a clearly labelled Interior360 services section to the directory with a WhatsApp contact button and a prefilled English message.
- Included the same contact block in the Google Apps Script source for later deployment.
- Directory submissions remain inactive until the Google backend is connected.

## [1.0.0] - 2026-10-21

### Added
- Interior360 home page and separate English `/sicily-tradespeople/` directory preview.
- Search, trade/town filters, profile cards and review forms.
- Google Apps Script source for moderated profiles and reviews stored in a private Google Sheet.
- GitHub Pages deployment configuration.
- Semantic versioning, visible version/build metadata and automated GitHub tags/releases.

### Availability
- This release establishes the website's first versioned baseline.
- The directory remains a preview until Google Apps Script is deployed and configured.
- Preview forms do not save submissions. No real contacts or reviews are included.
- A source release does not confirm successful live deployment or backend activation.
