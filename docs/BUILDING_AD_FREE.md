# Building the ad-free Windows release

The `ad-free` branch is the maintained ad-free build of Cockpit Tools v1.5.5. The earlier v1.3.81 branch is retained as `ad-free-v1.3.81-legacy` for rollback.

## Source verification

From the repository root:

```bash
npm ci
npm run typecheck
npm test
npm run test:release
npm run build
```

Run the Rust tests from `src-tauri`:

```bash
cargo test --package cockpit-tools --lib
```

## Windows packages

The **Ad-free Windows packages** GitHub Actions workflow builds Windows x64 MSI and NSIS EXE installers, a portable ZIP, and SHA-256 checksums. The workflow runs source verification first and only starts the Windows package build when verification passes.

Open **Actions → Ad-free Windows packages**, select the latest successful run, and download the artifact named `cockpit-tools-ad-free-windows-<run number>`.

## Update behavior

The upstream updater endpoints and updater artifact generation are disabled. Install future ad-free builds manually; an upstream update must not replace this fork's build.

## Data and rollback

The upgrade does not intentionally clear the application's existing account data. Before replacing an existing installation, keep a separate backup of the Cockpit Tools application data directory. If the new build fails to start or a migration behaves unexpectedly, reinstall the previous v1.3.81 build from the legacy branch's historical release artifacts and restore the data backup if needed.

The runtime filters legacy cached sponsor data so only the API Relay provider integration remains available. Promotional announcements and affiliate URL parameters are covered by regression tests.
