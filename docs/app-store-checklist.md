# IGNITE store checklist

Draft metadata and remaining manual steps for the first iOS and Google Play submissions.

## Target Rollout Territories

Phase 1 is the initial launch set. Hold every other territory until the notes below are cleared.

### Phase 1 (Initial Launch)

- United States
- Canada
- United Kingdom
- Australia

### Deferred / Held

- **EU:** hold until the LLC and Apple DSA trader contact details are finalized.
- **Territories with strict adult-content or local ICP/filing restrictions:** hold China, South Korea, and restricted Middle East regions.

Use the same Phase 1 country list in App Store Connect and Google Play Console.

## Draft App Store Connect metadata

| Field | Draft |
| --- | --- |
| App Name | IGNITE |
| Subtitle | Couples prompts for closeness |
| Promotional Text | A private companion for consenting adults. Draw a prompt, set the mood, and move at a pace that feels right. Everything stays on your device. |
| Keywords | couples,intimacy,romance,date night,prompts,relationship,adults,private |
| Bundle ID | `com.mikepeel.ignite` |
| Version | 1.0.0 |
| Build | 1 |
| Primary category | Lifestyle |
| Age rating | 17+ |

### Description

IGNITE is a private companion for consenting adults who want more closeness, play, and intention in their relationship.

Draw a prompt, choose a mood, and move at a pace that feels right. Play together or solo. Skip anything that does not feel right. The goal is connection, not performance.

- Five moods, from warm-up to adventurous
- Prompts for couples or solo play
- Points and progress that stay on this device
- No account, no ads, no tracking

IGNITE is intended only for consenting adults 18 years of age or older. All content is fictional and offered for entertainment.

### 17+ age rating notes

Apple’s questionnaire should reflect mature romantic and intimate themes. Suggested answers:

- Unrestricted web access: No
- Gambling: No
- Contests: No
- Medical or treatment information: None
- Alcohol, tobacco, or drug use: None
- Mature or suggestive themes: Frequent / Intense
- Sexual content or nudity: Frequent / Intense
- Horror or fear themes: None
- Violence: None
- Profanity or crude humor: Infrequent / Mild

The in-app age gate still requires an 18+ confirmation. The App Store rating is 17+ because that is Apple’s highest standard rating for this kind of content.

### App Privacy — Data Not Collected

Answer **Data Not Collected** for every category. IGNITE:

- Stores age confirmation, progress, points, preferences, and session history only on-device with AsyncStorage
- Does not receive personal data from the app
- Has no accounts, servers, ads, analytics, or tracking code
- Does not share data with third parties

Privacy Policy URL is required in App Store Connect even when no data is collected. Host the in-app Privacy Policy text at a public HTTPS URL before submission.

## Remaining manual steps for Mike

1. **Confirm the bundle ID.** The project currently uses `com.mikepeel.ignite`. Swap `ios.bundleIdentifier` in `app.json` before App Store Connect registration if a different domain should be used. The identifier cannot be changed after the app record is created.
2. **Apple Developer signing and `eas build`.** Enroll in the Apple Developer Program, then from the repo root run `eas login`, `eas build --platform ios --profile production`, and `eas submit --platform ios --profile production`. Fill `submit.production` in `eas.json` only after App Store Connect exists; do not commit Apple IDs, Team IDs, or secrets.
3. **Hosted Privacy Policy URL.** Publish the Privacy Policy (and Terms of Use) at a public URL and paste that URL into App Store Connect. The in-app screens are not a substitute for the hosted URL.
4. **App Store screenshots.** Capture required iPhone screenshots (and iPad if `supportsTablet` stays enabled) from a production-like build: age gate, play, More, Privacy Policy, and Terms of Use. Do not include explicit prompt text in store screenshots.
5. **App Review notes.** Mention the 18+ age gate, that all data is local, that Reset Current Session clears the current session's drawn cards, and that Erase All Local Data deletes the on-device store and returns the app to the age gate.
6. **Export compliance.** `ITSAppUsesNonExemptEncryption` is set to `false` because the app uses only standard OS encryption.

## Google Play Console Readiness Checklist

1. **Confirm the final `android.package`.** The project currently uses `com.mikepeel.ignite`, matching `ios.bundleIdentifier`. Change it in `app.json` before Play Console registration if a different ID should be used. The package name cannot be changed after the app is created.
2. **Register a Play Console account.** Google Play charges a **$25** one-time registration fee.
3. **Data safety form.** Declare that the app collects **zero data** and is **offline only**. Age confirmation, progress, points, preferences, and session history stay on-device in AsyncStorage. There is no account, server, ads, analytics, or tracking.
4. **IARC content rating.** Complete the IARC questionnaire for mature romantic and intimate themes and select **18+**. The in-app age gate already requires an 18+ confirmation.
5. **Hosted Privacy Policy URL.** Use the same public HTTPS Privacy Policy URL as iOS. The in-app Privacy Policy screen is not a substitute for the hosted URL.
6. **Closed testing for new personal accounts.** Personal Play accounts created after 13 November 2023 must run a closed test with at least **12 testers** opted in continuously for **14 days** before applying for production access.
7. **Upload the production `.aab`.** Build with `eas build --platform android --profile production`. Play requires an Android App Bundle. Use `eas build --platform android --profile preview` for a sideloadable APK. Confirm the uploaded bundle targets the current Play API level.
8. **Phase 1 countries.** In Play Console, make the app available in the United States, Canada, the United Kingdom, and Australia only, matching the target rollout above.
