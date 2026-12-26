# IGNITE App Store checklist

Draft metadata and remaining manual steps for the first iOS submission.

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
