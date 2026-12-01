# Building the ad-free Windows release

The `ad-free` branch is the maintained ad-free build of Cockpit Tools. The previous v1.3.81 branch is retained as `ad-free-v1.3.81-legacy` for rollback.

## Local verification

From the repository root:

```bash
npm install
npm run typecheck
npm test
npm run test:release
npm run build
```

Then run the Rust tests from `src-tauri`:

```bash
cargo test --package cockpit-tools --lib
```

## Windows packages

The **Ad-free Windows packages** GitHub Actions workflow builds the Windows x64 MSI and NSIS EXE installers, creates a portable ZIP, and publishes SHA-256 checksums as a downloadable workflow artifact.

Open **Actions → Ad-free Windows packages**, select the latest successful run, and download the artifact named `cockpit-tools-ad-free-windows-<run number>`.

The official updater endpoints and updater artifact generation are disabled in this fork. Install future ad-free builds manually; an upstream update must not replace this fork's build.

## Data and rollback

The upgrade does not intentionally clear the application's existing account data. Before replacing an existing installation, keep a separate backup of the Cockpit Tools application data directory. If the new build fails to start or a migration behaves unexpectedly, reinstall the previous v1.3.81 build from the legacy branch's historical release artifacts and restore the data backup if needed.

The provider page uses neutral interface copy across all supported locales. Promotional descriptions, referral wording, and sponsor logos are not part of the ad-free build.
The runtime also filters legacy cached sponsor data so only the API Relay provider integration remains available.
The Windows workflow pins the `x86_64-pc-windows-msvc` target and reads installers from that target's release directory.
The regression suite also asserts that the former campaign announcement and affiliate URL are absent while API Relay remains usable.
Campaign announcements already stored in an older local cache are also suppressed unconditionally, regardless of the campaign dates.
The obsolete promotional header component has been removed; the API Relay page uses the neutral provider header.
The test harness includes the helper dependencies used by the current v1.5.5 Codex components, so the full regression suite can run against the upgraded source.
