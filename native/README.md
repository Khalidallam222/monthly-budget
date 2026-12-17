# Android app (APK)

The app is the same `index.html` as the website, wrapped with Capacitor. Inside the app the page:
- keeps its data in the app (not cleared like a browser's), and after every change saves a copy to
  `Documents/MonthlyBudget/` on the phone (`budget-auto.json` with everything, and one
  `budget-YYYY-MM.json` per month). These files survive uninstalling the app;
- offers that copy back on a fresh install (or open any of them with "Open a backup file");
- saves backups and the CSV export through the share sheet (WhatsApp, Drive, Files).

## How it is built
`.github/workflows/android.yml` builds a signed APK on every push to `main` (or by hand from the
Actions tab -> "Android APK" -> Run workflow). The APK is attached to the GitHub release named
`latest` (and as a run artifact).

## One-time setup: the signing key
Every version must be signed with the same key, or it will not install over the previous one and the
user would have to uninstall (and lose the in-app data). The key lives outside the repo in
`../android-signing/`. Keep a copy of that folder somewhere safe.

Add two repository secrets (GitHub -> repo -> Settings -> Secrets and variables -> Actions):
- `ANDROID_KEYSTORE_B64`: the contents of `android-signing/release.p12.base64.txt`
- `ANDROID_KEYSTORE_PASSWORD`: the contents of `android-signing/keystore-password.txt`

## Local commands (optional, need JDK 21 + Android SDK)
    cd native && npm ci && npm run sync
    cd android && ./gradlew assembleRelease

`npm run sync` copies the page from the repo root into the app; never edit `native/www/`.

## Installing on the phone
Open the `latest` release on the phone (or send `monthly-budget.apk` to the phone), tap it, and allow
"Install unknown apps" when Android asks. Updates install over the old app and keep its data.
